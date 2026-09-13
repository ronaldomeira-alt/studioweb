"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AdminDemoContent, ContactInfo } from "@/lib/types";
import { Check, CheckCircle2, Save, Eye, Sliders } from "lucide-react";

interface AdminDemoSectionProps {
  demo: AdminDemoContent;
  contact: ContactInfo;
}

export const AdminDemoSection: React.FC<AdminDemoSectionProps> = ({
  demo,
  contact,
}) => {
  const [headline, setHeadline] = useState("Excelência & Alto Padrão Digital");
  const [phone, setPhone] = useState(contact.whatsappDisplay);
  const [saved, setSaved] = useState(false);

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <section id="painel" className="py-24 md:py-32 bg-[#04060A] border-t border-white/[0.08] apple-grid relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-16">
          <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-3 py-1 rounded-full">
            {demo.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {demo.title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            {demo.subtitle}
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center max-w-5xl mx-auto">
          {/* Left features list */}
          <div className="lg:col-span-5 space-y-3.5">
            <h3 className="text-lg font-bold text-white mb-2">
              Autonomia sem complicação:
            </h3>

            {demo.features.map((feat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl glass-apple flex items-start gap-3"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{feat.title}</h4>
                  <p className="text-[11px] text-zinc-300 mt-0.5">{feat.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right interactive box with glassmorphism */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-3xl p-6 sm:p-8 glass-apple border-white/15"
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
              <span className="text-xs font-medium text-zinc-200 flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                Simulador do Seu Painel
              </span>
              <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
                /admin
              </span>
            </div>

            <form onSubmit={handleSimulate} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-medium text-zinc-300 mb-1">
                  Frase de Boas-Vindas
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-zinc-300 mb-1">
                  WhatsApp da Empresa
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-emerald-300 font-mono focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-xs text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-md shadow-emerald-950/50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Salvar Alteração</span>
                </button>

                {saved && (
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 animate-fade-in">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Atualizado no site em 0.1s!
                  </span>
                )}
              </div>
            </form>

            {/* Live Preview Box with subtle specular glass container */}
            <div className="mt-5 p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span className="text-zinc-200 flex items-center gap-1 font-medium">
                  <Eye className="w-3 h-3 text-emerald-400" />
                  Visualização ao vivo:
                </span>
                <span className="font-mono text-[10px] text-emerald-400">Ao Vivo</span>
              </div>
              <div className="p-4 bg-[#080C14] rounded-xl border border-white/10 space-y-1">
                <div className="text-sm sm:text-base font-bold text-white leading-snug">
                  {headline || "Sua frase aqui"}
                </div>
                <div className="text-xs text-emerald-400 font-mono">
                  WhatsApp: {phone || contact.whatsappDisplay}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
