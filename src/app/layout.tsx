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
  title: "StudioWeb — O site que define a sua marca",
  description:
    "Design de alta precisão, fluidez extrema e autonomia total. Criamos a presença digital de empresas que exigem excelência.",
  keywords: [
    "criação de sites",
    "studioweb",
    "sites de alta performance",
    "landing page",
    "site institucional",
  ],
  authors: [{ name: "StudioWeb" }],
  openGraph: {
    title: "StudioWeb — O site que define a sua marca",
    description:
      "Design de precisão, carregamento instantâneo e autonomia total para você mesmo gerenciar sua empresa.",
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
      <body className="min-h-full flex flex-col bg-[#05070B] text-zinc-100 selection:bg-emerald-500/20 selection:text-emerald-300">
        {children}
      </body>
    </html>
  );
}
