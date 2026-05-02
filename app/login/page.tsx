"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/components/Input";
import Button from "@/components/button";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const router = useRouter();

    async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        setErrorMessage("");

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })

        if (error) {
            console.error(error.message);
            setErrorMessage("E-mail ou senha inválidos.");
            return;
        }

        console.log("Usuário logado:", data);
        router.replace("/notes");
    }

    useEffect(() => {
        const checkSession = async () => {
            const { data } = await supabase.auth.getSession();

            if (data.session) {
                router.replace("/notes");
            }
        };

        checkSession();
    }, [router]);

    return (
        <main className="min-h-screen flex items-center justify-center px-4 pt-10 sm:pt-0">
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-full max-w-sm mx-4 p-6 border rounded-lg"
            >
                {/* Title */}
                <h1 className="text-2xl font-semibold text-center">
                    Entrar
                </h1>

                {/* E-mail */}
                <Input
                    label="E-mail"
                    id="email"
                    type="email"
                    placeholder="Insira seu e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {/* Password */}
                <Input
                    label="Senha"
                    id="password"
                    type="password"
                    placeholder="Insira sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {errorMessage && (
                    <p className="text-sm text-red-500 text-center">
                        {errorMessage}
                    </p>
                )}

                {/* Button */}
                <Button type="submit" className="hover:bg-gray-700">
                    Entrar
                </Button>
                <p className="text-sm text-center text-gray-400">
                    Ainda não tem uma conta?{" "}
                    <Link href="/register" className="underline hover:text-white transition">
                        Cadastre-se
                    </Link>
                </p>
            </form>
        </main>
    );
}