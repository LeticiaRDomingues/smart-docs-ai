import Button from "./Button";

type NoteCardProps = {
    id: string;
    title: string;
    content: string;
    onEdit: (id: string) => void;
};

export default function NoteCard({ id, title, content, onEdit }: NoteCardProps) {
    return (
        <article className="rounded-lg border border-gray-800 bg-zinc-950 p-5 transition hover:border-gray-600">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold">{title}</h2>

                    <p className="mt-2 max-h-12 overflow-hidden text-gray-400">
                        {content}
                    </p>
                </div>

                <Button variant="ghost" onClick={() => onEdit(id)}>
                    Editar
                </Button>
            </div>
        </article>
    )
}