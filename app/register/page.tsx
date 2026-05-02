"use client";

import { useState } from "react";
import Link from "next/link";
import Input from "@/components/Input";
import Button from "@/components/button";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        console.log({ email, password });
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