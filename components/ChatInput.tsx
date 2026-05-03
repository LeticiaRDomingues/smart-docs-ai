"use client";

import { useRef } from "react";
import { FiArrowUp } from "react-icons/fi";
import Button from "@/components/Button";

interface ChatInputProps {
    value: string;
    onChange: (value: string) => void;
    onSend: () => void;
    disabled?: boolean;
    isLoading?: boolean;
}

export default function ChatInput({
    value,
    onChange,
    onSend,
    disabled = false,
    isLoading = false,
}: ChatInputProps) {
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
        onChange(e.target.value);

        e.target.style.height = "auto";
        e.target.style.height = `${e.target.scrollHeight}px`;
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend();
        }
    }

    return (
        <div className="flex w-full items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-2 shadow-lg">
            <textarea
                ref={textareaRef}
                id="chat-message"
                value={value}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="Pergunte algo sobre suas notas..."
                disabled={disabled || isLoading}
                rows={1}
                className="max-h-32 min-h-10 flex-1 resize-none overflow-y-auto bg-transparent px-3 py-2 text-white placeholder:text-zinc-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />

            <Button
                type="button"
                onClick={onSend}
                isLoading={isLoading}
                disabled={disabled || isLoading || !value.trim()}
                className={`shrink-0 flex items-center justify-center p-2 rounded-full transition ${value.trim()
                        ? "bg-zinc-700 hover:bg-zinc-600"
                        : "bg-zinc-800 opacity-50"
                    }`}
            >
                <FiArrowUp size={18} />
            </Button>
        </div>
    );
}