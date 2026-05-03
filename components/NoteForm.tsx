import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import Input from "@/components/Input";
import Button from "@/components/Button";
import Textarea from "./Textarea";
import Link from "next/link";

type NoteFormProps = {
    mode: "create" | "edit";
    initialTitle?: string;
    initialContent?: string;
    loading?: boolean;
    noteId?: string;
    onSubmit: (title: string, content: string) => void;
    onCancel: () => void;
    onDelete?: () => void;
};

type SimilarNote = {
    note_id: string;
    title: string;
    content: string;
    similarity: number;
};

export default function NoteForm({
    mode,
    initialTitle = "",
    initialContent = "",
    loading = false,
    noteId,
    onSubmit,
    onCancel,
    onDelete,
}: NoteFormProps) {
    const [title, setTitle] = useState(initialTitle);
    const [content, setContent] = useState(initialContent);

    const [similarNote, setSimilarNote] = useState<SimilarNote | null>(null);

    const [checkingSimilar, setCheckingSimilar] = useState(false);

    useEffect(() => {
        if (!content.trim() || content.trim().length < 20) {
            return;
        }

        const timer = setTimeout(async () => {
            setCheckingSimilar(true);
            setSimilarNote(null);

            const { data, error } = await supabase.functions.invoke("find-similar-notes", {
                body: {
                    content,
                    excludeNoteId: noteId,
                },
            });

            if (error) {
                console.error("Erro ao buscar notas similares:", error);
                setCheckingSimilar(false);
                return;
            }

            const firstMatch = (data?.data?.[0] as SimilarNote) ?? null;

            setSimilarNote(firstMatch);
            setCheckingSimilar(false);
        }, 700);

        return () => clearTimeout(timer);
    }, [content, noteId]);

    return (
        <main className="min-h-screen bg-black text-white px-16 py-8">
            <h1 className="text-3xl font-bold mb-8">
                {mode === "create" ? "Nova nota" : "Editar nota"}
            </h1>

            <Input
                id="title"
                label="Título"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Digite o título da nota"
            />

            <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Escreva sua nota..."
                className="h-100.5 resize-none"
            />

            {checkingSimilar && (
                <p className="mt-3 text-sm text-zinc-500">
                    Verificando notas similares...
                </p>
            )}

            {content.trim().length >= 20 && similarNote && (
                <div className="mt-3 rounded-md border border-yellow-700 bg-yellow-950/30 p-3 text-sm text-yellow-200">
                    Parece que já existe uma nota similar a esta:{" "}
                    <Link
                        href={`/notes/${similarNote.note_id}/edit`}
                        className="underline hover:text-yellow-100"
                    >
                        {similarNote.title || "Ver nota"}
                    </Link>
                </div>
            )}

            <div className="mt-10 flex gap-5">
                <Button
                    onClick={() => onSubmit(title, content)}
                    isLoading={loading}
                    variant="primary"
                >
                    Salvar
                </Button>

                <Button
                    onClick={() => {
                        if (title || content) {
                            const confirm = window.confirm("Descartar alterações?");
                            if (!confirm) return;
                        }
                        onCancel();
                    }}
                    variant="danger"
                >
                    Cancelar
                </Button>

                {mode === "edit" && onDelete && (
                    <Button
                        onClick={onDelete}
                        variant="ghost"
                    >
                        Deletar
                    </Button>
                )}
            </div>
        </main>
    );
}