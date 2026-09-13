"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AdminDemoContent, ContactInfo } from "@/lib/types";
import { DynamicIcon } from "./DynamicIcon";
import {
  Sparkles,
  Sliders,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  Shield,
  Eye,
  Save,
} from "lucide-react";

interface AdminDemoSectionProps {
  demo: AdminDemoContent;
  contact: ContactInfo;
}

export const AdminDemoSection: React.FC<AdminDemoSectionProps> = ({ demo, contact }) => {
  const [sampleHeadline, setSampleHeadline] = useState("Seja a Escolha #1 no Seu Segmento");
  const [samplePhone, setSamplePhone] = useState(contact.whatsappDisplay);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSimulateSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 3000);
  };

  return (
    <section id="painel" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-cyan-600/10 via-indigo-600/10 to-violet-600/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5" />
            {demo.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            {demo.title}
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            {demo.subtitle}
          </p>
        </div>

        {/* Interactive Simulation Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          {/* Left: Features points */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              Liberdade real para a sua empresa
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Você não precisa esperar dias ou pagar taxas extras a uma agência para
              alterar uma promoção, trocar o telefone da recepção ou atualizar as fotos dos
              seus produtos.
            </p>

            <div className="space-y-4 pt-2">
              {demo.features.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/30 transition-all flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                    <DynamicIcon name={item.iconName} className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.title}</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>Experimentar o painel real (/admin)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Interactive Simulator */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#0C101C] border border-white/10 shadow-2xl shadow-cyan-950/40 overflow-hidden">
              {/* Simulator Header */}
              <div className="px-6 py-4 bg-[#080B14] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
                  <span className="text-xs font-mono text-zinc-400 ml-2">
                    Demonstração Interativa do Painel
                  </span>
                </div>
                <span className="text-[11px] text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  Teste Você Mesmo
                </span>
              </div>

              {/* Simulator Form & Live Preview */}
              <div className="p-6 space-y-6">
                <form onSubmit={handleSimulateSave} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Frase de Destaque da Sua Empresa (Headline)
                    </label>
                    <input
                      type="text"
                      value={sampleHeadline}
                      onChange={(e) => setSampleHeadline(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                      placeholder="Digite um título..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Telefone do WhatsApp de Atendimento
                    </label>
                    <input
                      type="text"
                      value={samplePhone}
                      onChange={(e) => setSamplePhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-emerald-400 font-mono text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                      placeholder="(00) 00000-0000"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/20 transition-all"
                    >
                      <Save className="w-4 h-4" />
                      <span>Salvar Alteração</span>
                    </button>

                    {savedSuccess && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 animate-fade-in font-medium">
                        <CheckCircle2 className="w-4 h-4" />
                        Atualizado no site em 0.1 segundo!
                      </span>
                    )}
                  </div>
                </form>

                {/* Simulated Live Preview Card */}
                <div className="p-4 rounded-2xl bg-black/50 border border-cyan-500/30 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="flex items-center gap-1.5 text-cyan-300 font-medium">
                      <Eye className="w-3.5 h-3.5" />
                      Pré-visualização do Site ao Vivo:
                    </span>
                    <span className="font-mono text-zinc-400">Tempo real</span>
                  </div>

                  <div className="p-4 rounded-xl bg-gradient-to-br from-[#0B101D] to-[#0A0D15] border border-white/10 space-y-2">
                    <div className="text-base sm:text-lg font-black text-white leading-snug">
                      {sampleHeadline || "Sua Frase Aqui"}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>WhatsApp Ativo: {samplePhone || contact.whatsappDisplay}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
