"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import Button from "@/components/Button";
import NoteCard from "@/components/NoteCard";
import AppMenu from "@/components/AppMenu";
import Link from "next/link";

type Note = {
    id: string;
    title: string;
    content: string;
}

export default function Notes() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    useEffect(() => {
        const fetchNotes = async () => {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            if (!user) {
                setLoading(false);
                router.replace("/login");
                return;
            }

            const { data, error } = await supabase
                .from("notes")
                .select("id, title, content")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false });

            if (error) {
                console.error(error);
                alert("Erro ao carregar notas.");
                setLoading(false);
                return;
            }

            setNotes(data ?? []);
            setLoading(false);
        };

        fetchNotes();
    }, [router]);

    if (loading) {
        return <p className="min-h-screen p-8 text-white">Carregando notas...</p>;
    }

    return (
        <main className="min-h-screen text-white">
            <header className="sticky top-0 z-20 border-b border-zinc-900 bg-black/80 backdrop-blur-md">
                <div className="flex h-24 w-full items-center justify-between px-6">
                    <div className="flex items-center gap-5">
                        <AppMenu />

                        <div>
                            <h1 className="text-3xl font-semibold">Minhas notas</h1>
                            <p className="text-sm text-gray-400">
                                Gerencie sua base de conhecimento semântica.
                            </p>
                        </div>
                    </div>

                    <Link href="/notes/new">
                        <Button type="button" variant="primary">
                            Nova nota
                        </Button>
                    </Link>
                </div>
            </header>

            <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8">
                {notes.length === 0 ? (
                    <section className="rounded-lg border border-zinc-700 p-6">
                        <div className="py-12 text-center">
                            <h2 className="text-xl font-medium">Nenhuma nota ainda</h2>
                            <p className="mt-2 text-sm text-gray-400">
                                Crie sua primeira nota para começar.
                            </p>
                        </div>
                    </section>
                ) : (
                    <section>
                        <div className="grid gap-4">
                            {notes.map((note) => (
                                <NoteCard
                                    key={note.id}
                                    id={note.id}
                                    title={note.title}
                                    content={note.content}
                                    onEdit={(id) => router.push(`/notes/${id}/edit`)}
                                />
                            ))}
                        </div>
                    </section>
                )}
            </section>
        </main>
    );
}