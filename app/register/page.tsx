"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/components/Input";
import Button from "@/components/Button";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const passwordRules = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        symbol: /[^A-Za-z0-9]/.test(password),
    };
    const [showPassword, setShowPassword] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState("");
    const isPasswordValid = Object.values(passwordRules).every(Boolean);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const router = useRouter();


    async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        setErrorMessage(""); //Serve para limpar a mensagem de erro anterior
        setSuccessMessage(""); //Serve para limpar a mensagem de sucesso anterior

        if (!email) {
            setErrorMessage("O e-mail é obrigatório.");
            return;
        }

        if (!password) {
            setErrorMessage("A senha é obrigatória.");
            return;
        }

        if (!isPasswordValid) {
            setErrorMessage("A senha precisa ter pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e símbolo.");
            return;
        }

        if (!confirmPassword) {
            setErrorMessage("Confirme sua senha.");
            return;
        }

        if (password !== confirmPassword) {
            setErrorMessage("As senhas não coincidem.");
            return;
        }

        const siteUrl =
            process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: `${siteUrl}/auth/callback`,
            },
        });

        if (error) {
            console.error(error.message);

            const msg = error.message.toLowerCase();

            if (msg.includes("password")) {
                setErrorMessage("A senha precisa ter pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e símbolo.");
            } else if (msg.includes("invalid email")) {
                setErrorMessage("E-mail inválido.");
            } else if (msg.includes("rate limit")) {
                setErrorMessage("Muitas tentativas. Aguarde alguns segundos e tente novamente.");
            } else if (msg.includes("already registered")) {
                setErrorMessage("Este e-mail já está cadastrado.");
            } else {
                setErrorMessage("Algo deu errado. Tente novamente.");
            }

            return;
        }

        if (!data.user) return;

        console.log("Usuário criado:", data);
        setSuccessMessage("Conta criada! Verifique seu e-mail para confirmar.");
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
                    type={showPassword ? "text" : "password"}
                    placeholder="Crie sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-sm text-gray-400 underline self-start"
                >
                    {showPassword ? "Ocultar senha" : "Mostrar senha"}
                </button>
                <div className="text-xs space-y-1">
                    <p className={passwordRules.length ? "text-green-500" : "text-red-500"}>
                        {passwordRules.length ? "✔" : "✖"} Mínimo 8 caracteres
                    </p>

                    <p className={passwordRules.uppercase ? "text-green-500" : "text-red-500"}>
                        {passwordRules.uppercase ? "✔" : "✖"} Letra maiúscula
                    </p>

                    <p className={passwordRules.lowercase ? "text-green-500" : "text-red-500"}>
                        {passwordRules.lowercase ? "✔" : "✖"} Letra minúscula
                    </p>

                    <p className={passwordRules.number ? "text-green-500" : "text-red-500"}>
                        {passwordRules.number ? "✔" : "✖"} Número
                    </p>

                    <p className={passwordRules.symbol ? "text-green-500" : "text-red-500"}>
                        {passwordRules.symbol ? "✔" : "✖"} Símbolo
                    </p>
                </div>
                <Input
                    label="Confirmar senha"
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirme sua senha"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {errorMessage && (
                    <p className="text-sm text-red-500 text-center">
                        {errorMessage}
                    </p>
                )}

                {successMessage && (
                    <p className="text-sm text-green-500 text-center">
                        {successMessage}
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