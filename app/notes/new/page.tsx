"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import Input from "@/components/Input";
import Button from "@/components/button";

export default function NewNotePage() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleCreate = async () => {
        if (!title.trimEnd() || !content.trim()) {
            alert("Preencha o título e o conteúdo da nota.");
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

        const { error } = await supabase.from("notes").insert([
            {
                title,
                content,
                user_id: user.id,
            },
        ]);

        setLoading(false);

        if (error) {
            console.error(error);
            alert("Erro ao salvar nota");
            return;
        }

        router.push("/notes");
    };

    return (
        <main className="min-h-screen px-6 py-10">
            <div className="mx-auto w-full max-w-4xl">
                <h1 className="text-2xl font-bold mb-4">Nova nota</h1>

                <Input
                    id="title"
                    label="Título"
                    placeholder="Digite o título da nota"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border-gray-700"
                />

                <textarea
                    className="mt-6 block w-full min-h-[60vh] resize-none rounded-lg border border-gray-700 bg-black p-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Escreva sua nota..."
                />

                <Button
                    onClick={handleCreate}
                    disabled={loading}
                    className="mt-4 hover:bg-gray-900"
                >
                    {loading ? "Salvando..." : "Salvar nota"}
                </Button>
            </div>
        </main>
    );
}