"use client";

import React from "react";
import { motion } from "framer-motion";
import { ContactInfo } from "@/lib/types";
import { MessageCircle, ArrowRight, ShieldCheck, Heart, Smile } from "lucide-react";

interface CtaFinalSectionProps {
  contact: ContactInfo;
}

export const CtaFinalSection: React.FC<CtaFinalSectionProps> = ({ contact }) => {
  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultMessage
  )}`;

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-[#FAFAFB] to-blue-50/60 border-t border-zinc-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 sm:p-14 border border-blue-100 shadow-xl shadow-blue-500/5"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            Atendimento Online no WhatsApp
          </span>

          <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight mb-4">
            Vamos conversar sem compromisso sobre o seu site?
          </h2>

          <p className="text-base sm:text-lg text-zinc-600 max-w-xl mx-auto mb-8 leading-relaxed">
            Mande uma mensagem agora. Vamos tirar todas as suas dúvidas com calma e te
            ajudar a escolher o melhor caminho para a sua empresa.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/25 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5 fill-white/20" />
              <span>Chamar no WhatsApp ({contact.whatsappDisplay})</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-8 mt-8 border-t border-zinc-100 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Pagamento facilitado em até 12x
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smile className="w-4 h-4 text-blue-600" />
              Suporte amigo e paciente
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-500" />
              Garantia de satisfação
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
