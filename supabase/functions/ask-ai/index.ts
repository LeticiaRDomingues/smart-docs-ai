import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { question, messages = [] } = await req.json();

    if (!question) {
      return Response.json(
        { error: "Missing question" },
        { status: 400, headers: corsHeaders }
      );
    }

    const openAiKey = Deno.env.get("OPENAI_API_KEY");
    const supabaseUrl = Deno.env.get("PROJECT_URL");
    const anonKey = Deno.env.get("ANON_KEY");

    if (!openAiKey || !supabaseUrl || !anonKey) {
      return Response.json(
        { error: "Missing environment variables" },
        { status: 500, headers: corsHeaders }
      );
    }

    const supabase = createClient(supabaseUrl, anonKey, {
      global: {
        headers: {
          Authorization: req.headers.get("Authorization") ?? "",
        },
      },
    });

    const embeddingResponse = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openAiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "text-embedding-3-small",
        input: question,
      }),
    });

    if (!embeddingResponse.ok) {
      const errorText = await embeddingResponse.text();

      return Response.json(
        { error: "Failed to generate embedding", details: errorText },
        { status: 500, headers: corsHeaders }
      );
    }

    const embeddingData = await embeddingResponse.json();
    const embedding = embeddingData.data[0].embedding;

    const { data: matches, error: matchError } = await supabase.rpc("match_notes", {
      query_embedding: embedding,
      match_count: 5,
      similarity_threshold: 0.35,
    });

    if (matchError) {
      return Response.json(
        { error: "Failed to fetch matching notes", details: matchError.message },
        { status: 500, headers: corsHeaders }
      );
    }

    if (!matches || matches.length === 0) {
      return Response.json(
        {
          answer: "Não encontrei nenhuma nota parecida o suficiente para responder com segurança.",
          matches: [],
        },
        { headers: corsHeaders }
      );
    }

    const context = matches
      .map((note, index) => {
        return `Nota ${index + 1}
Título: ${note.title}
Conteúdo: ${note.content_snapshot ?? note.content}`;
      })
      .join("\n\n---\n\n");

    const completionResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openAiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.2,
        messages: [
  {
    role: "system",
    content:
      "Você é o assistente do SmartDocs.ai. Responda em português do Brasil. Use as notas fornecidas como fonte principal. Também considere o histórico da conversa para entender referências como 'isso', 'esse conceito', 'essa nota' ou 'explique melhor'. Se a informação não estiver nas notas nem no histórico, diga que não encontrou informação suficiente.",
  },
  {
    role: "user",
    content: `
      Histórico da conversa:
      ${messages.map((m) => `${m.role}: ${m.content}`).join("\n")}

      Notas encontradas:
      ${context}

      Pergunta atual:
      ${question}
      `,
        },
      ],
      }),
    });

    if (!completionResponse.ok) {
      const errorText = await completionResponse.text();

      return Response.json(
        { error: "Failed to generate answer", details: errorText },
        { status: 500, headers: corsHeaders }
      );
    }

    const completionData = await completionResponse.json();
    const answer = completionData.choices?.[0]?.message?.content;

    return Response.json(
      {
        answer: answer ?? "Não consegui gerar uma resposta.",
        matches,
      },
      { headers: corsHeaders }
    );
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500, headers: corsHeaders }
    );
  }
});