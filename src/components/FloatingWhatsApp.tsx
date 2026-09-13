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
        <div className="mb-3 p-3.5 bg-white text-zinc-800 rounded-2xl shadow-xl border border-zinc-200/80 max-w-[250px] relative animate-fade-in">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-zinc-400 hover:text-zinc-600 p-1"
            aria-label="Fechar aviso"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-1.5 mb-1 text-xs font-bold text-emerald-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Online agora</span>
          </div>
          <p className="text-xs text-zinc-600 leading-snug">
            Oi! Quer saber quanto custa ou como fica o site para o seu tipo de negócio? Fale com a gente.
          </p>
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-r border-b border-zinc-200 transform rotate-45"></div>
        </div>
      )}

      {/* Button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-600/30 hover:shadow-emerald-600/50 transition-all duration-300 transform hover:scale-105"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-40 animate-ping -z-10" style={{ animationDuration: "3s" }}></span>
        <MessageCircle className="w-7 h-7 fill-white/20" />
      </a>
    </div>
  );
};
