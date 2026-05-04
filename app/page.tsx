"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/Button";

export default function Home() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white px-6">
      <div className="max-w-2xl text-center flex flex-col gap-6">

        <h1 className="text-4xl font-bold">
          SmartDocs.ai
        </h1>

        <p className="text-zinc-400 text-lg">
          Sua base de conhecimento inteligente.
          Crie notas, evite duplicidade e faça perguntas usando IA.
        </p>

        <div className="flex justify-center gap-4 mt-4">
          <Button
            variant="primary"
            onClick={() => router.push("/register")}
            className="px-6 py-2"
          >
            Criar conta
          </Button>

          <Button
            variant="ghost"
            onClick={() => router.push("/login")}
            className="px-6 py-2"
          >
            Entrar
          </Button>
        </div>

        <p className="text-xs text-zinc-500 mt-6">
          Organize conhecimento • Busque com semântica • Converse com suas notas
        </p>
      </div>
    </main>
  );
}