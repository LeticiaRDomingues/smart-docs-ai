"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/components/Input";
import Button from "@/components/button";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const router = useRouter();

    async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        setErrorMessage(""); //Serve para limpar o erro anterior

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });


        if (error) {
            console.error(error.message);

            if (error.message.includes("Password")) {
                setErrorMessage("A senha precisa ter pelo menos 6 caracteres.");
            } else if (error.message?.toLowerCase().includes("email")) {
                setErrorMessage("E-mail inválido ou já cadastrado.");
            } else {
                setErrorMessage("Algo deu errado. Tente novamente.");
            }
            return;
        }

        if (!data.user) return;

        console.log("Usuário criado:", data);

        router.push("/login");
    }

    return (
        <main className="min-h-screen flex items-center justify-center px-4 pt-10 sm:pt-0">
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-full max-w-sm p-6 border rounded-lg"
            >
                {/* Title */}
                <h1 className="text-2xl font-semibold text-center">
                    Criar conta
                </h1>

                {/* Email */}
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
                    placeholder="Crie sua senha"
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
                    Cadastrar
                </Button>
                <p className="text-sm text-center text-gray-400">
                    Já tem uma conta?{" "}
                    <Link href="/login" className="underline hover:text-white transition">
                        Entrar
                    </Link>
                </p>
            </form>
        </main>
    );
}