"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function AppMenu() {
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const [email, setEmail] = useState<string | null>(null);

    useEffect(() => {
        const getUser = async () => {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            setEmail(user?.email ?? null);
        };

        getUser();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push("/login");
    };

    return (
        <div className="relative">
            {/* BOTÃO HAMBURGER */}
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-label="Abrir menu"
                className="flex h-10 w-10 items-center justify-center rounded-md text-gray-300 transition hover:bg-zinc-800 hover:text-white"
            >
                <div className="flex flex-col gap-1">
                    <span className="h-0.5 w-5 rounded bg-current"></span>
                    <span className="h-0.5 w-5 rounded bg-current"></span>
                    <span className="h-0.5 w-5 rounded bg-current"></span>
                </div>
            </button>

            {open && (
                <div className="absolute left-0 top-12 z-50 w-56 rounded-lg border border-zinc-800 bg-zinc-950 p-2 shadow-lg">
                    {email && (
                        <div className="mb-2 border-b border-zinc-800 px-3 pb-2">
                            <p className="text-xs text-zinc-500">Logado(a) como</p>
                            <p className="truncate text-sm text-zinc-300 font-medium">
                                {email}
                            </p>
                        </div>
                    )}

                    <Link
                        href="/notes"
                        className="block rounded-md px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 hover:text-white"
                        onClick={() => setOpen(false)}
                    >
                        Notas
                    </Link>

                    <Link
                        href="/chat"
                        className="block rounded-md px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 hover:text-white"
                        onClick={() => setOpen(false)}
                    >
                        Chat Q&A
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="block w-full rounded-md px-3 py-2 text-left text-sm text-red-400 hover:bg-zinc-800"
                    >
                        Sair
                    </button>
                </div>
            )}
        </div>
    );
}