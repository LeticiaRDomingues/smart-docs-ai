import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  try {
    const body = await req.json();

    const note_id = body.note_id ?? body.record?.id;
    const user_id = body.user_id ?? body.record?.user_id;
    const content = body.content ?? body.record?.content;

    if (!note_id || !user_id || !content) {
      return Response.json(
        { error: "Missing note_id, user_id or content" },
        { status: 400 }
      );
    }

    const openAiKey = Deno.env.get("OPENAI_API_KEY");
    const supabaseUrl = Deno.env.get("PROJECT_URL");
    const serviceRoleKey = Deno.env.get("SERVICE_ROLE_KEY");

     if (!openAiKey || !supabaseUrl || !serviceRoleKey) {
      return Response.json(
        { error: "Missing environment variables" },
        { status: 500 }
      );
    }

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
        { status: 500 }
      );
    }

    const embeddingData = await embeddingResponse.json();
    const embedding = embeddingData.data[0].embedding;

    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const { error } = await supabase
      .from("note_embeddings")
      .upsert(
        {
          note_id,
          user_id,
          embedding,
          content_snapshot: content,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "note_id" }
      );

    if (error) {
      return Response.json(
        { error: "Failed to save embedding", details: error.message },
        { status: 500 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
});