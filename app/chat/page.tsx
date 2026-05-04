"use client";

import { useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase/client";
import ChatInput from "@/components/ChatInput";
import AppMenu from "@/components/AppMenu";

type Message = {
    role: "user" | "assistant";
    content: string;
};

export default function Chat() {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const bottomRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    function handleSend() {
        if (!input.trim()) return;

        const userMessage: Message = {
            role: "user",
            content: input,
        };

        const botMessage: Message = {
            role: "assistant",
            content: "Resposta fake por enquanto 👀",
        };

        setMessages((prev) => [...prev, userMessage, botMessage]);
        setInput("");
    }

    useEffect(() => {
        console.log("Chat page carregou");

        const getToken = async () => {
            const { data, error } = await supabase.auth.getSession();

            console.log("SESSION DATA:", data);
            console.log("SESSION ERROR:", error);
            console.log("TOKEN:", data.session?.access_token);
        };

        getToken();
    }, []);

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
                            className={`max-w-[80%] rounded-xl px-4 py-2 ${msg.role === "user"
                                ? "self-end bg-zinc-800"
                                : "self-start bg-zinc-900"
                                }`}
                        >
                            {msg.content}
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