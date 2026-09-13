import React from "react";
import { ContactInfo } from "@/lib/types";
import { MessageCircle, ArrowRight, ShieldCheck, Zap, Clock } from "lucide-react";

interface CtaFinalSectionProps {
  contact: ContactInfo;
}

export const CtaFinalSection: React.FC<CtaFinalSectionProps> = ({ contact }) => {
  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultMessage
  )}`;

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow and radial gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#090A0F] via-[#0E1527] to-[#090A0F] -z-10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/20 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-slow"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-cyan-500/30 backdrop-blur-2xl shadow-2xl shadow-cyan-950/40 relative overflow-hidden">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Atendimento Imediato Disponível</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
            Pronto para transformar a presença digital da sua empresa?
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Fale diretamente com nossa equipe técnica pelo WhatsApp. Analisamos seu
            projeto gratuitamente e enviamos uma proposta sob medida em poucos minutos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <MessageCircle className="w-5 h-5 fill-white/20 group-hover:scale-110 transition-transform" />
              <span>Chamar no WhatsApp ({contact.whatsappDisplay})</span>
              <ArrowRight className="w-4 h-4 text-emerald-100 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 mt-10 border-t border-white/10 text-xs text-zinc-400">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Contrato Formal & Nota Fiscal</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Entrega Pontual Garantida</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Suporte Direto por 60 Dias</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
