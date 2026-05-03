"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function AppMenu() {
    const [open, setOpen] = useState(false);
    const router = useRouter();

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

            {/* DROPDOWN */}
            {open && (
                <div className="absolute left-0 top-12 z-50 w-44 rounded-lg border border-zinc-800 bg-zinc-950 p-2 shadow-lg">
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