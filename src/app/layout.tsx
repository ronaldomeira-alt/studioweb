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
  title: "StudioWeb | Criação de Sites de Alta Performance & Painel Próprio",
  description:
    "Desenvolvemos sites ultrarrápidos, landing pages de alta conversão e plataformas corporativas sob medida com Next.js e painel administrativo exclusivo.",
  keywords: [
    "criação de sites",
    "landing page alta conversão",
    "site institucional",
    "desenvolvedor nextjs",
    "studioweb",
    "painel administrativo",
    "sites rápidos",
  ],
  authors: [{ name: "StudioWeb" }],
  openGraph: {
    title: "StudioWeb | Sites de Alta Performance & Painel Próprio",
    description:
      "Transforme visitantes em clientes fiéis com sites modernos, rápidos e com autonomia total para editar textos e fotos.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth dark`}
    >
      <body className="min-h-full flex flex-col bg-[#090A0F] text-zinc-100 selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
