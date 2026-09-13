"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { ContactInfo } from "@/lib/types";

interface FloatingWhatsAppProps {
  contact: ContactInfo;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ contact }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultMessage
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Tooltip / Speech Bubble */}
      {showTooltip && (
        <div className="mb-3 p-3.5 bg-[#0D1322]/95 backdrop-blur-xl border border-emerald-500/30 text-white rounded-2xl shadow-2xl max-w-[260px] animate-fade-in relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-zinc-400 hover:text-white p-1"
            aria-label="Fechar mensagem"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-xs font-bold text-emerald-400">Online agora</span>
          </div>
          <p className="text-xs text-zinc-200 leading-snug">
            Olá! Precisa de um orçamento para seu novo site? Fale conosco no WhatsApp.
          </p>
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#0D1322] border-r border-b border-emerald-500/30 transform rotate-45"></div>
        </div>
      )}

      {/* Floating Button with pulsing ring */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp oficial da StudioWeb"
        className="relative group flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-all duration-300 transform hover:scale-110"
      >
        {/* Pulsing ring animation */}
        <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-75 animate-ping -z-10" style={{ animationDuration: "3s" }}></span>

        <MessageCircle className="w-7 h-7 fill-white/20" />
      </a>
    </div>
  );
};
