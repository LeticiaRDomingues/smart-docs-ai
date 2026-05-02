"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import Link from "next/link";
import Button from "@/components/button";

export default function Notes() {
    const router = useRouter();

    useEffect(() => {
        const checkSession = async () => {
            const { data } = await supabase.auth.getSession();

            if (!data.session) {
                router.replace("/login");
            }
        };

        checkSession();
    }, [router]);

    return (
        <main className="min-h-screen px-6 py-8">
            <section className="max-w-4xl mx-auto flex flex-col gap-6">
                <header className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-semibold">Minhas notas</h1>
                        <p className="text-sm text-gray-400">
                            Gerencie sua base de conhecimento semântica.
                        </p>
                    </div>

                    <Link href="/notes/new">
                        <Button type="button" className="hover:bg-gray-700">
                            Nova nota
                        </Button>
                    </Link>
                </header>

                <section className="border border-zinc-700 rounded-lg p-6">
                    <div className="text-center py-12">
                        <h2 className="text-xl font-medium">Nenhuma nota ainda</h2>
                        <p className="text-sm text-gray-400 mt-2">
                            Crie sua primeira nota para começar.
                        </p>
                    </div>
                </section>
            </section>
        </main>
    );
}