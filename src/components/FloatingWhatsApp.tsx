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
      {/* Speech bubble */}
      {showTooltip && (
        <div className="mb-3 p-3.5 bg-[#0C101A]/95 text-white rounded-2xl shadow-2xl border border-white/10 max-w-[240px] relative backdrop-blur-xl animate-fade-in">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-zinc-400 hover:text-white p-1"
            aria-label="Fechar"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-1.5 mb-1 text-[11px] font-semibold text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Online agora</span>
          </div>
          <p className="text-xs text-zinc-300 leading-snug">
            Olá! Tem alguma dúvida sobre a criação do seu site? Fale direto conosco.
          </p>
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#0C101A] border-r border-b border-white/10 transform rotate-45"></div>
        </div>
      )}

      {/* Button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp oficial"
        className="relative flex items-center justify-center w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-950/60 border border-emerald-400/30 transition-all duration-300 transform hover:scale-105"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-40 animate-ping -z-10" style={{ animationDuration: "3.5s" }}></span>
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
};
