"use client";

import React, { useState } from "react";
import Image from "next/image";
import { HeroContent, ContactInfo } from "@/lib/types";
import {
  Sparkles,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Star,
  Flame,
  Layout,
  SlidersHorizontal,
  CheckCircle2,
  Crown,
} from "lucide-react";

interface HeroProps {
  hero: HeroContent;
  contact: ContactInfo;
}

export const Hero: React.FC<HeroProps> = ({ hero, contact }) => {
  const [activeTab, setActiveTab] = useState<"preview" | "admin">("preview");

  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultMessage
  )}`;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-36 overflow-hidden bg-[#06080E]">
      {/* Dynamic Aurora Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-purple-600/20 rounded-full blur-[160px] pointer-events-none -z-10 animate-aurora"></div>
      <div className="absolute top-1/3 right-5 w-[500px] h-[500px] bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/2 left-5 w-[450px] h-[450px] bg-violet-600/15 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      {/* Subtle Starry texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none -z-10 opacity-70"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          {/* Emotional Luxury Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-cyan-500/30 text-cyan-200 text-xs sm:text-sm font-medium shadow-2xl backdrop-blur-xl relative group">
            <span className="absolute inset-0 rounded-full shimmer-border opacity-30 group-hover:opacity-70 transition-opacity"></span>
            <Crown className="w-4 h-4 text-amber-300 animate-pulse" />
            <span className="relative z-10 font-semibold">{hero.badge}</span>
          </div>

          {/* Headline with Emotional Punch */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.12]">
            {hero.titleLine1}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-cyan-300 to-violet-300">
              {hero.titleHighlight}
            </span>{" "}
            {hero.titleLine2}
          </h1>

          {/* Subtitle touching real business pain & desire */}
          <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-3xl mx-auto">
            {hero.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto relative group overflow-hidden inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="absolute inset-0 shimmer-button opacity-30 group-hover:opacity-60 transition-opacity"></div>
              <MessageCircle className="w-5 h-5 text-white fill-white/20 group-hover:scale-110 transition-transform relative z-10" />
              <span className="relative z-10">{hero.ctaPrimaryText}</span>
              <ArrowRight className="w-4 h-4 text-emerald-100 group-hover:translate-x-1.5 transition-transform relative z-10" />
            </a>

            <a
              href="#servicos"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-zinc-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-cyan-400/40 transition-all duration-300 backdrop-blur-xl group"
            >
              <span>{hero.ctaSecondaryText}</span>
              <Sparkles className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition-transform" />
            </a>
          </div>

          {/* Trust Stars and Proof */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-zinc-300">
            <div className="flex items-center gap-1.5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="font-semibold text-white">5.0 de Avaliação Média</span>
            </div>
            <span className="hidden sm:inline text-zinc-600">•</span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Garantia total de aprovação visual
            </span>
            <span className="hidden sm:inline text-zinc-600">•</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Você no controle com painel próprio
            </span>
          </div>
        </div>

        {/* Product Visual Mockup Showcase with Glowing Shimmer */}
        <div className="mt-14 relative max-w-5xl mx-auto">
          {/* Shimmer Border Wrap */}
          <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-b from-cyan-400/50 via-indigo-500/30 to-violet-500/20 shadow-2xl shadow-cyan-950/60">
            <div className="rounded-3xl bg-[#0B0F1C]/95 backdrop-blur-2xl overflow-hidden border border-white/10">
              
              {/* Browser window top bar */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#080B14] border-b border-white/10 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/90 shadow-sm shadow-rose-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/90 shadow-sm shadow-amber-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/90 shadow-sm shadow-emerald-500/50"></div>
                  <span className="ml-3 hidden sm:inline-block font-mono text-[11px] text-cyan-300 bg-cyan-950/40 px-3 py-0.5 rounded-full border border-cyan-500/30">
                    🔒 https://suaempresa.com.br
                  </span>
                </div>

                {/* Tabs switcher */}
                <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
                  <button
                    onClick={() => setActiveTab("preview")}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === "preview"
                        ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Layout className="w-3.5 h-3.5" />
                    <span>Visão do Cliente</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("admin")}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === "admin"
                        ? "bg-indigo-600 text-white shadow-md"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Seu Painel Fácil</span>
                  </button>
                </div>
              </div>

              {/* Window Content */}
              <div className="relative min-h-[380px] sm:min-h-[460px] bg-gradient-to-br from-[#0A0E1A] via-[#0E1528] to-[#080B13] p-6 sm:p-10 flex flex-col justify-center">
                {activeTab === "preview" ? (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-6 space-y-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-semibold border border-cyan-500/20">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        Design que Gera Desejo Imediato
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                        A Presença Digital que Sua Marca Merece Ter
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        Imagine seu cliente abrindo seu link e se deparando com uma plataforma
                        impecável, elegante, fluida e com fotos deslumbrantes. Ele não busca mais
                        ninguém: ele quer fechar com você.
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-xs text-emerald-300 font-semibold">
                          <Flame className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Converte 3x mais</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-950/50 border border-cyan-500/30 text-xs text-cyan-300 font-semibold">
                          <Crown className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Padrão Internacional</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-6 relative">
                      <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl group">
                        <div className="relative w-full h-64 sm:h-76">
                          <Image
                            src={hero.heroMockupUrl}
                            alt="Mockup StudioWeb"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                            priority
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/90 via-transparent to-transparent"></div>
                          <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-black/75 backdrop-blur-xl border border-white/15 flex items-center justify-between">
                            <span className="text-xs font-bold text-white">Experiência Imersiva em Celulares</span>
                            <span className="text-xs text-emerald-400 font-semibold">WhatsApp Integrado</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#0D1324] rounded-2xl border border-white/10 p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
                        <span className="text-sm font-bold text-white">
                          Seu Painel de Controle Sem Segredos
                        </span>
                      </div>
                      <span className="text-xs text-cyan-400 font-mono">Autonomia 100%</span>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed">
                      Altere títulos, promoções, preços de produtos, fotos e telefones de atendimento
                      quando quiser, no seu computador ou no celular, sem esperar nem pagar nada a mais.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                      <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                        <span className="text-zinc-400 block font-semibold">1. Troque Frases</span>
                        <span className="text-white">Digite a nova mensagem e salve na hora.</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                        <span className="text-zinc-400 block font-semibold">2. Mude Fotos</span>
                        <span className="text-white">Adicione seus novos trabalhos com preview.</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                        <span className="text-zinc-400 block font-semibold">3. Atualize o WhatsApp</span>
                        <span className="text-emerald-400 font-medium">Troque o atendente em 10s.</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Floating Metric Badge 1 (Left) */}
          <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-6 -left-6 bg-[#0E1528]/95 backdrop-blur-2xl border border-amber-500/40 px-5 py-4 rounded-2xl shadow-2xl shadow-amber-950/50 animate-float-slow">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-black text-white">{hero.floatingCard1Metric}</div>
              <div className="text-[11px] text-zinc-300">{hero.floatingCard1Label}</div>
            </div>
          </div>

          {/* Floating Metric Badge 2 (Right) */}
          <div className="hidden sm:flex items-center gap-3.5 absolute -top-6 -right-6 bg-[#0E1528]/95 backdrop-blur-2xl border border-cyan-500/40 px-5 py-4 rounded-2xl shadow-2xl shadow-cyan-950/50 animate-float-slow" style={{ animationDelay: "2s" }}>
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-black text-white">{hero.floatingCard2Metric}</div>
              <div className="text-[11px] text-zinc-300">{hero.floatingCard2Label}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
