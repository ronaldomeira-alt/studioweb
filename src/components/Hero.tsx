"use client";

import React, { useState } from "react";
import Image from "next/image";
import { HeroContent, ContactInfo } from "@/lib/types";
import {
  Sparkles,
  MessageCircle,
  ArrowRight,
  Zap,
  Gauge,
  CheckCircle2,
  Lock,
  Code2,
  Layout,
  SlidersHorizontal,
} from "lucide-react";

interface HeroProps {
  hero: HeroContent;
  contact: ContactInfo;
}

export const Hero: React.FC<HeroProps> = ({ hero, contact }) => {
  const [activeTab, setActiveTab] = useState<"preview" | "code" | "admin">("preview");

  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultMessage
  )}`;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Glow Orbs in the background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-indigo-600/15 rounded-full blur-[130px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/2 left-5 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 grid-background opacity-40 -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium shadow-inner shadow-cyan-500/10 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: "6s" }} />
            <span>{hero.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.15]">
            {hero.titleLine1}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-violet-400">
              {hero.titleHighlight}
            </span>{" "}
            {hero.titleLine2}
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-3xl mx-auto">
            {hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <MessageCircle className="w-5 h-5 text-white fill-white/20 group-hover:scale-110 transition-transform" />
              <span>{hero.ctaPrimaryText}</span>
              <ArrowRight className="w-4 h-4 text-emerald-100 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#servicos"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-zinc-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-md"
            >
              <span>{hero.ctaSecondaryText}</span>
            </a>
          </div>

          {/* Micro trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Sem mensalidades de plataforma
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Painel de gestão próprio incluso
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Garantia de pontuação 95+ no Google
            </span>
          </div>
        </div>

        {/* Product Visual Mockup Showcase */}
        <div className="mt-14 relative max-w-5xl mx-auto">
          {/* Neon border glow container */}
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-cyan-500/40 via-indigo-500/20 to-transparent shadow-2xl shadow-cyan-500/10">
            <div className="rounded-2xl bg-[#0B0F19]/90 backdrop-blur-2xl overflow-hidden border border-white/10">
              
              {/* Browser window top bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#080B12] border-b border-white/10 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-3 hidden sm:inline-block font-mono text-[11px] text-zinc-400 bg-white/5 px-3 py-0.5 rounded-md border border-white/5">
                    https://studioweb.com.br/demo-live
                  </span>
                </div>

                {/* Tabs switcher */}
                <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded-lg border border-white/5">
                  <button
                    onClick={() => setActiveTab("preview")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs transition-all ${
                      activeTab === "preview"
                        ? "bg-cyan-500/20 text-cyan-300 font-semibold shadow"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Layout className="w-3.5 h-3.5" />
                    <span>Site Final</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("admin")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs transition-all ${
                      activeTab === "admin"
                        ? "bg-indigo-500/20 text-indigo-300 font-semibold shadow"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Painel /admin</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("code")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs transition-all ${
                      activeTab === "code"
                        ? "bg-violet-500/20 text-violet-300 font-semibold shadow"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Next.js 16</span>
                  </button>
                </div>
              </div>

              {/* Window Content */}
              <div className="relative min-h-[380px] sm:min-h-[460px] bg-gradient-to-br from-[#0B0F19] via-[#0E1526] to-[#0A0D17] p-6 sm:p-8 flex flex-col justify-center">
                {activeTab === "preview" && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-6 space-y-4">
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 text-xs font-mono">
                        <Zap className="w-3.5 h-3.5" />
                        Next.js 16 + Tailwind CSS v4
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                        Design Magnético & Carregamento Sub-segundo
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        Cada linha de código é construída pensando em conversão. Animações
                        leves a 60 FPS, SEO configurado para o topo do Google e integração
                        instantânea com WhatsApp.
                      </p>
                      <div className="flex items-center gap-3 pt-2">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-zinc-200">
                          <Gauge className="w-4 h-4 text-emerald-400" />
                          <span>Lighthouse: 100/100</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-zinc-200">
                          <Lock className="w-4 h-4 text-cyan-400" />
                          <span>SSL & CDN Inclusos</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-6 relative">
                      <div className="relative rounded-xl overflow-hidden border border-white/15 shadow-2xl group">
                        <div className="relative w-full h-64 sm:h-72">
                          <Image
                            src={hero.heroMockupUrl}
                            alt="Mockup StudioWeb"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                            priority
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-transparent to-transparent"></div>
                          <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
                            <span className="text-xs font-medium text-white">Visual Moderno e Responsivo</span>
                            <span className="text-[11px] text-cyan-400 font-mono">100% Mobile Ready</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "admin" && (
                  <div className="bg-[#0D121F] rounded-xl border border-white/10 p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                        <span className="text-sm font-semibold text-white">Painel Administrativo da Sua Empresa</span>
                      </div>
                      <span className="text-xs text-cyan-400 font-mono">/admin</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                        <span className="text-zinc-400">Título do Site</span>
                        <div className="text-white font-medium bg-black/40 px-2 py-1 rounded border border-white/10">
                          {hero.titleHighlight}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                        <span className="text-zinc-400">WhatsApp de Atendimento</span>
                        <div className="text-emerald-400 font-mono font-medium bg-black/40 px-2 py-1 rounded border border-white/10">
                          {contact.whatsappDisplay}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                        <span className="text-zinc-400">Status dos Serviços</span>
                        <div className="text-cyan-400 font-medium bg-black/40 px-2 py-1 rounded border border-white/10 flex items-center justify-between">
                          <span>3 Ativos</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-400 pt-1">
                      💡 Você ganha acesso total para alterar preços, textos, fotos e números com 1 clique, sem depender de programador.
                    </p>
                  </div>
                )}

                {activeTab === "code" && (
                  <div className="bg-[#05070B] rounded-xl border border-white/10 p-5 font-mono text-xs text-zinc-300 space-y-2 overflow-x-auto">
                    <div className="text-zinc-400">// StudioWeb Architecture - Zero Bloat</div>
                    <div className="text-cyan-400">export default async function StudioPlatform() &#123;</div>
                    <div className="pl-4 text-zinc-400">
                      const speed = await benchmarkCoreWebVitals(); // <span className="text-emerald-400">TTFB: 42ms</span>
                    </div>
                    <div className="pl-4 text-zinc-400">
                      const seo = await optimizeSchemaAndMetaTags(); // <span className="text-emerald-400">Score: 100</span>
                    </div>
                    <div className="pl-4 text-violet-400">return &lt;Experience luxury conversionRate="high" /&gt;;</div>
                    <div className="text-cyan-400">&#125;</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Floating Metric Badge 1 (Left) */}
          <div className="hidden sm:flex items-center gap-3 absolute -bottom-6 -left-6 bg-[#0E1322]/90 backdrop-blur-xl border border-cyan-500/30 px-5 py-3.5 rounded-2xl shadow-xl shadow-cyan-950/40 animate-float">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Gauge className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-black text-white">{hero.floatingCard1Metric}</div>
              <div className="text-[11px] text-zinc-400">{hero.floatingCard1Label}</div>
            </div>
          </div>

          {/* Floating Metric Badge 2 (Right) */}
          <div className="hidden sm:flex items-center gap-3 absolute -top-6 -right-6 bg-[#0E1322]/90 backdrop-blur-xl border border-indigo-500/30 px-5 py-3.5 rounded-2xl shadow-xl shadow-indigo-950/40 animate-float" style={{ animationDelay: "1.5s" }}>
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-black text-white">{hero.floatingCard2Metric}</div>
              <div className="text-[11px] text-zinc-400">{hero.floatingCard2Label}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
