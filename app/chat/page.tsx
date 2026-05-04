"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import ChatInput from "@/components/ChatInput";
import AppMenu from "@/components/AppMenu";

type Source = {
    id: string;
    title: string;
};

type Message = {
    role: "user" | "assistant";
    content: string;
    sources?: Source[];
};

type Match = {
    note_id: string;
    title: string;
};

export default function Chat() {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const bottomRef = useRef<HTMLDivElement | null>(null);
    const router = useRouter();

    useEffect(() => {
        const checkSession = async () => {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            if (!session) {
                router.push("/login");
            }
        };

        checkSession();
    }, [router]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    async function handleSend() {
        if (!input.trim()) return;

        const question = input.trim();

        setMessages((prev) => [
            ...prev,
            { role: "user", content: question },
        ]);

        setInput("");

        try {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            if (!session?.access_token) {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        content: "Você precisa estar logada para usar o chat.",
                    },
                ]);
                return;
            }

            const res = await fetch(
                `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/ask-ai`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${session.access_token}`,
                    },
                    body: JSON.stringify({
                        question,
                        messages: [
                            ...messages,
                            { role: "user", content: question },
                        ],
                    }),
                }
            );

            const data = await res.json();

            console.log("ASK AI STATUS:", res.status);
            console.log("ASK AI RESPONSE:", data);

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: data.answer ?? data.error ?? "Erro ao responder 😢",
                    sources: data.matches?.map((note: Match) => ({
                        id: note.note_id,
                        title: note.title,
                    })),
                },
            ]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: "Erro ao conectar com a IA 😢",
                },
            ]);
        }
    }

    return (
        <main className="h-screen flex flex-col bg-black text-white">
            <div className="p-4 shrink-0">
                <AppMenu />
            </div>

            <div className="flex-1 overflow-y-auto px-4">
                <div className="mx-auto w-full max-w-3xl flex flex-col gap-4 py-4">
                    {messages.map((msg, i) => (
                        <div
                            key={i}
                            className={`max-w-[80%] rounded-xl px-4 py-2 whitespace-pre-line ${msg.role === "user"
                                ? "self-end bg-zinc-800"
                                : "self-start bg-zinc-900"
                                }`}
                        >
                            <div className="flex flex-col gap-2">
                                <span>{msg.content}</span>

                                {msg.sources && msg.sources.length > 0 && (
                                    <div className="mt-2 text-xs text-zinc-400">
                                        <p className="mb-1">Fontes:</p>

                                        <div className="flex flex-wrap gap-2">
                                            {msg.sources.map((source) => (
                                                <a
                                                    key={source.id}
                                                    href={`/notes/${source.id}/edit`}
                                                    className="rounded-md bg-zinc-800 px-2 py-1 hover:bg-zinc-700 transition"
                                                >
                                                    {source.title}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    <div ref={bottomRef} />
                </div>
            </div>

            <div className="shrink-0 w-full px-4 pb-6">
                <div className="mx-auto w-full max-w-3xl">
                    <ChatInput
                        value={input}
                        onChange={setInput}
                        onSend={handleSend}
                    />

                    <p className="pt-2 text-center text-xs text-zinc-500">
                        O SmartDocs.ai pode cometer erros. Confira informações importantes.
                    </p>
                </div>
            </div>
        </main>
    );
}