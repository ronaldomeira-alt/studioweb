"use client";

import React from "react";
import { motion } from "framer-motion";
import { ContactInfo } from "@/lib/types";
import { MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";

interface CtaFinalSectionProps {
  contact: ContactInfo;
}

export const CtaFinalSection: React.FC<CtaFinalSectionProps> = ({ contact }) => {
  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultMessage
  )}`;

  return (
    <section className="py-24 md:py-32 bg-[#04060A] border-t border-white/[0.08] apple-grid relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] glow-ambient-emerald pointer-events-none -z-10 opacity-70"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl p-8 sm:p-14 glass-apple border-white/15"
        >
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-500/30 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Atendimento Imediato Disponível
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Pronto para ter um site impecável?
          </h2>

          <p className="text-sm sm:text-base text-zinc-300 max-w-lg mx-auto mb-8 leading-relaxed">
            Converse diretamente com a gente no WhatsApp. Enviamos uma proposta
            sob medida para a sua empresa em poucos minutos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/40 transition-all duration-300 shadow-xl shadow-emerald-950/50 transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chamar no WhatsApp ({contact.whatsappDisplay})</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-200" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-8 mt-8 border-t border-white/10 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Pagamento em até 12x
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Suporte humano por 60 dias
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Garantia total de aprovação
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
