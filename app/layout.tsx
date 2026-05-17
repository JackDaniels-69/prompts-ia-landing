import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "20 Prompts de IA Para Negócios Locais — Domine a IA e Exploda Seus Resultados",
  description:
    "Chega de perder tempo tentando descobrir como usar IA. Esses 20 prompts prontos fazem a IA trabalhar por você — gerar clientes, criar conteúdo e automatizar sua rotina em minutos.",
  openGraph: {
    title: "20 Prompts de IA Para Negócios Locais",
    description:
      "Prompts prontos que fazem a IA trabalhar por você. Gere clientes, crie conteúdo e automatize sua rotina.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
