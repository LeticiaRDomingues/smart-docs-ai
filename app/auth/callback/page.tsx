"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function AuthCallback() {
    const router = useRouter();

    useEffect(() => {
        const handleAuth = async () => {
            const { data, error } = await supabase.auth.getSession();

            if (error) {
                console.error(error);
            }

            if (data?.session) {
                console.log("Sessão ativa");
            }

            // sempre redireciona
            router.replace("/login");
        };

        handleAuth();
    }, [router]);

    return <p>Confirmando...</p>;
}