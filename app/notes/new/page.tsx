"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import NoteForm from "@/components/NoteForm";

export default function NewNotePage() {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleCreate = async (title: string, content: string) => {
        if (!title.trimEnd() || !content.trim()) {
            alert("Preencha o título e o conteúdo da nota.");
            return;
        }

        setLoading(true);

        const {
            data: { user },
            error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
            setLoading(false);
            alert("Você precisa estar logada para criar uma nota.");
            router.push("/login");
            return;
        }

        const { data: note, error } = await supabase
            .from("notes")
            .insert([
                {
                    title,
                    content,
                    user_id: user.id,
                },
            ])
            .select("id, title, content, user_id")
            .single();

        setLoading(false);

        if (error) {
            console.error(error);
            alert("Erro ao salvar nota");
            return;
        }

        console.log("Nota criada:", note);
        router.push("/notes");
    };

    return (
        <NoteForm
            mode="create"
            loading={loading}
            onSubmit={handleCreate}
            onCancel={() => router.push("/notes")}
        />
    );
}