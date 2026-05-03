import { useState } from "react";
import Input from "@/components/Input";
import Button from "@/components/Button";
import Textarea from "./Textarea";

type NoteFormProps = {
    mode: "create" | "edit";
    initialTitle?: string;
    initialContent?: string;
    loading?: boolean;
    onSubmit: (title: string, content: string) => void;
    onCancel: () => void;
    onDelete?: () => void;
};

export default function NoteForm({
    mode,
    initialTitle = "",
    initialContent = "",
    loading = false,
    onSubmit,
    onCancel,
    onDelete,
}: NoteFormProps) {
    const [title, setTitle] = useState(initialTitle);
    const [content, setContent] = useState(initialContent);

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
                            const confirm = window.confirm("Dercartar alterações?");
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