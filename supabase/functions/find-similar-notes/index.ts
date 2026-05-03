import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  try {
    const { content, excludeNoteId } = await req.json();

    if (!content) {
      return Response.json(
        { error: "Missing content" },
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
        input: content,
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

    const { data, error } = await supabase.rpc("match_notes", {
      query_embedding: embedding,
      match_count: 3,
      similarity_threshold: 0.3,
    });

    if (error) {
      return Response.json(
        { error: "Failed to fetch similar notes", details: error.message },
        { status: 500, headers: corsHeaders }
      );
    }

    const filteredData = excludeNoteId
      ? data?.filter((note) => note.note_id !== excludeNoteId)
      : data;

    return Response.json(
      { data: filteredData },
      { headers: corsHeaders }  
    );

  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500, headers: corsHeaders }
    );
  }
});