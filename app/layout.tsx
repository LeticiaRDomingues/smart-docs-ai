import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartDocs.ai",
  description: "Sua base de conhecimento inteligente com IA.",
  openGraph: {
    title: "SmartDocs.ai",
    description: "Organize seu conhecimento com IA. Crie notas, evite duplicidade e converse com seus dados.",
    type: "website",
    locale: "pt_BR",
    siteName: "SmartDocs.ai",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}