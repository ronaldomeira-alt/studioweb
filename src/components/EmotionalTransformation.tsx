"use client";

import React, { useState } from "react";
import { Sparkles, HeartCrack, CheckCircle2, Flame, ArrowRight, ShieldAlert, Trophy } from "lucide-react";
import { ContactInfo } from "@/lib/types";

interface EmotionalTransformationProps {
  contact: ContactInfo;
}

export const EmotionalTransformation: React.FC<EmotionalTransformationProps> = ({ contact }) => {
  const [activeView, setActiveView] = useState<"after" | "before">("after");

  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    "Olá! Quero transformar meu site para que minha marca passe autoridade e feche contratos sem briga por preço."
  )}`;

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-[#06080E]">
      {/* Background radial lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-cyan-600/10 via-indigo-600/15 to-purple-600/10 rounded-full blur-[160px] pointer-events-none -z-10 animate-aurora"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 via-cyan-500/10 to-violet-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            O Impacto Invisível nas Suas Vendas
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            As pessoas compram pela{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-cyan-300 to-violet-400">
              emoção e pelo status
            </span>
            . Seu site desperta desejo ou dúvida?
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            Antes de ler uma linha sequer sobre o seu serviço, o cérebro do seu cliente já
            julgou o seu nível de profissionalismo pela beleza visual e pela agilidade da sua página.
          </p>

          {/* Interactive Switcher */}
          <div className="pt-6 flex items-center justify-center">
            <div className="p-1.5 rounded-2xl bg-black/60 border border-white/10 flex items-center gap-2 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setActiveView("after")}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                  activeView === "after"
                    ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/30"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>Com o Site StudioWeb (Prestígio)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveView("before")}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                  activeView === "before"
                    ? "bg-rose-950/80 border border-rose-500/40 text-rose-300 shadow-lg shadow-rose-950/40"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <span>Com Site Amador / Lento</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Box Dynamic */}
        <div className="max-w-5xl mx-auto">
          {activeView === "after" ? (
            <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-b from-[#0F1629]/95 to-[#090D18]/95 border-2 border-cyan-500/50 shadow-2xl shadow-cyan-950/50 backdrop-blur-2xl transition-all duration-500">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    A Experiência que Converte Visitantes em Contratos
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                    Autoridade Imponência & Fechamento Descomplicado
                  </h3>
                </div>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-xl shadow-emerald-500/25 transition-all transform hover:scale-105"
                >
                  <span>Quero essa Presença na Minha Empresa</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="text-emerald-400 font-bold text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Percepção de Valor Imediata
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    O cliente entra e sente: &ldquo;Essa empresa é a melhor do mercado&rdquo;. O valor
                    cobrado deixa de ser questionado porque a embalagem transmite luxo e competência.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="text-cyan-400 font-bold text-sm flex items-center gap-2">
                    <Flame className="w-4 h-4" />
                    Decisão de Compra Rápida
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    Design magnético com carregamento instantâneo. A pessoa não tem tempo de ter
                    dúvidas: ela clica no WhatsApp já com o desejo quente de contratar você.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="text-violet-400 font-bold text-sm flex items-center gap-2">
                    <Trophy className="w-4 h-4" />
                    Orgulho de Divulgar
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    Nunca mais hesite em mandar seu link para grandes parceiros, investidores ou clientes VIPs.
                    Seu site se torna o maior trunfo da sua reputação comercial.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl p-8 sm:p-12 bg-[#12080D]/90 border border-rose-500/30 shadow-2xl backdrop-blur-2xl transition-all duration-500">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-rose-500/20">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-rose-400 flex items-center gap-1.5">
                    <HeartCrack className="w-4 h-4" />
                    O Custo Invisível de uma Presença Amadora
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-zinc-200 mt-1">
                    Clientes Desconfiados & Vendas Perdidas no Silêncio
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
                <div className="p-5 rounded-2xl bg-rose-500/[0.04] border border-rose-500/10 space-y-2">
                  <div className="text-rose-400 font-bold text-sm">
                    Preço Questionado Constantemente
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Se o seu site parece improvisado, o prospecto acha que você deve cobrar barato e pede
                    descontos agressivos o tempo todo.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-rose-500/[0.04] border border-rose-500/10 space-y-2">
                  <div className="text-rose-400 font-bold text-sm">
                    Dinheiro de Tráfego Desperdiçado
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Você paga caro no Google ou Instagram por clique, mas a pessoa desiste nos 4 segundos
                    de tela em branco antes do site abrir.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-rose-500/[0.04] border border-rose-500/10 space-y-2">
                  <div className="text-rose-400 font-bold text-sm">
                    Sensação de Frustração e Insegurança
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Você sabe que seu trabalho é excelente, mas seu site não reflete isso, dando a impressão
                    injusta de que você é menor do que seus concorrentes.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
