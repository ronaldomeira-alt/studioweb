import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudioWeb | Criação de Sites Simples, Lindos e com Suporte Humano",
  description:
    "Criamos seu site profissional com visual moderno, rápido e fácil de atualizar. Sem complicações e com atendimento direto no WhatsApp.",
  keywords: [
    "criação de sites",
    "fazer site profissional",
    "landing page",
    "site institucional",
    "studioweb",
    "site para empresas",
  ],
  authors: [{ name: "StudioWeb" }],
  openGraph: {
    title: "StudioWeb | Criação de Sites Simples, Lindos e com Suporte Humano",
    description:
      "O site que você sempre quis para a sua empresa. Rápido, elegante e você mesmo mexe quando quiser.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAFB] text-zinc-900 selection:bg-blue-100 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}
