"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import NoteForm from "@/components/NoteForm";

export default function EditNotePage() {
    const [initialTitle, setInitialTitle] = useState("");
    const [initialContent, setInitialContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const router = useRouter();
    const params = useParams();
    const noteId = params.id as string;

    useEffect(() => {
        const fetchNote = async () => {
            const { data, error } = await supabase
                .from("notes")
                .select("id, title, content")
                .eq("id", noteId)
                .single();

            if (error) {
                console.error(error);
                alert("Erro ao carregar nota.");
                router.push("/notes");
                return;
            }

            setInitialTitle(data.title);
            setInitialContent(data.content);
            setFetching(false);
        };

        fetchNote();
    }, [noteId, router]);

    const handleUpdate = async (title: string, content: string) => {
        if (!title.trim() || !content.trim()) {
            alert("Preencha o título e o conteúdo da nota.");
            return;
        }

        setLoading(true);

        const {
            data: { user },
        } = await supabase.auth.getUser();

        const { error } = await supabase
            .from("notes")
            .update({ title, content })
            .eq("id", noteId)
            .eq("user_id", user?.id);

        setLoading(false);

        if (error) {
            console.error(error);
            alert("Erro ao editar nota.");
            return;
        }

        router.push("/notes");
    };

    const handleDelete = async () => {
        const confirm = window.confirm("Tem certeza que deseja deletar essa nota?");
        if (!confirm) return;

        setLoading(true);

        const {
            data: { user },
        } = await supabase.auth.getUser();

        const { error } = await supabase
            .from("notes")
            .delete()
            .eq("id", noteId)
            .eq("user_id", user?.id);

        setLoading(false);

        if (error) {
            console.error(error);
            alert("Erro ao deletar nota.");
            return;
        }

        router.push("/notes");
    };

    if (fetching) {
        return <p className="p-8 text-white">Carregando nota...</p>;
    }

    return (
        <NoteForm
            mode="edit"
            initialTitle={initialTitle}
            initialContent={initialContent}
            loading={loading}
            onSubmit={handleUpdate}
            onCancel={() => router.push("/notes")}
            onDelete={handleDelete}
        />
    );
}