"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AdminDemoContent, ContactInfo } from "@/lib/types";
import {
  Sparkles,
  CheckCircle2,
  Save,
  Eye,
  Sliders,
  Smartphone,
  Check,
} from "lucide-react";

interface AdminDemoSectionProps {
  demo: AdminDemoContent;
  contact: ContactInfo;
}

export const AdminDemoSection: React.FC<AdminDemoSectionProps> = ({
  demo,
  contact,
}) => {
  const [headline, setHeadline] = useState("Atendimento com Carinho e Qualidade");
  const [phone, setPhone] = useState(contact.whatsappDisplay);
  const [saved, setSaved] = useState(false);

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <section id="painel" className="py-20 md:py-28 bg-[#FAFAFB] border-t border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
            {demo.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight">
            {demo.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600">
            {demo.subtitle}
          </p>
        </div>

        {/* Interactive Simulator Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Left features list */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold text-zinc-900">
              Você no controle, sem dor de cabeça:
            </h3>

            <div className="space-y-3 pt-1">
              {demo.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900">{feat.title}</h4>
                    <p className="text-xs text-zinc-500 mt-0.5">{feat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live simulation box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200/80 shadow-xl shadow-zinc-300/20"
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-100">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-700 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-600" />
                Simulação: Teste Você Mesmo
              </span>
              <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full font-medium">
                Tempo Real
              </span>
            </div>

            <form onSubmit={handleSimulate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Frase de Boas-Vindas do Site
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Telefone do WhatsApp de Atendimento
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-blue-500 transition-colors font-mono"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xs"
                >
                  <Save className="w-4 h-4" />
                  <span>Salvar Alteração</span>
                </button>

                {saved && (
                  <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5 animate-fade-in">
                    <CheckCircle2 className="w-4 h-4" />
                    Atualizado no site em 0.1 segundo!
                  </span>
                )}
              </div>
            </form>

            {/* Live Preview Box */}
            <div className="mt-5 p-4 rounded-2xl bg-gradient-to-b from-blue-50/50 to-indigo-50/30 border border-blue-100 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span className="font-semibold text-blue-900 flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  Como o visitante vê no celular:
                </span>
                <span className="font-mono text-xs text-emerald-600 font-bold">Ao Vivo</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-zinc-100 shadow-xs space-y-1.5">
                <div className="text-base sm:text-lg font-bold text-zinc-900 leading-snug">
                  {headline || "Sua frase aqui"}
                </div>
                <div className="text-xs text-emerald-700 font-medium">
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
