"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HeroContent, ContactInfo } from "@/lib/types";
import {
  Sparkles,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Star,
  CheckCircle2,
  Clock,
  Laptop,
  Smartphone,
} from "lucide-react";

interface HeroProps {
  hero: HeroContent;
  contact: ContactInfo;
}

export const Hero: React.FC<HeroProps> = ({ hero, contact }) => {
  const [deviceTab, setDeviceTab] = useState<"desktop" | "mobile">("desktop");

  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultMessage
  )}`;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-[#FAFBFD] via-[#F4F6F8] to-[#FAFBFD]">
      {/* Soft warm background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-blue-100/40 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-emerald-100/30 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge with motion */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs sm:text-sm font-semibold shadow-xs mb-6"
        >
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span>{hero.badge}</span>
        </motion.div>

        {/* Minimalist Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-900 tracking-tight leading-[1.15]"
        >
          {hero.titleLine1}{" "}
          <span className="text-blue-600 underline decoration-blue-200 decoration-wavy decoration-2">
            {hero.titleHighlight}
          </span>
          <br className="hidden sm:block" />
          <span className="text-zinc-700 text-3xl sm:text-4xl md:text-5xl block mt-2 font-bold">
            {hero.titleLine2}
          </span>
        </motion.h1>

        {/* Short Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-base sm:text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed"
        >
          {hero.subtitle}
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/35 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5 fill-white/20" />
            <span>{hero.ctaPrimaryText}</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#modelos"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-base font-semibold text-zinc-700 bg-white hover:bg-zinc-50 border border-zinc-200 shadow-xs hover:border-zinc-300 transition-all duration-300"
          >
            <span>{hero.ctaSecondaryText}</span>
          </a>
        </motion.div>

        {/* Quick comfort indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-600"
        >
          <span className="inline-flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Sem mensalidades
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Você mesmo edita fotos e textos
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Suporte amigo no WhatsApp
          </span>
        </motion.div>

        {/* Visual Showcase: Device Frame with Smooth Floating Feeling */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          className="mt-12 relative max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl p-3 sm:p-4 border border-zinc-200/90 shadow-2xl shadow-zinc-400/20">
            {/* Top Bar of the Mockup */}
            <div className="flex items-center justify-between px-3 py-2 bg-zinc-50 rounded-2xl border border-zinc-100 mb-3 text-xs text-zinc-600">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                <span className="ml-2 font-mono text-[11px] text-zinc-600 hidden sm:inline">
                  https://suaempresa.com.br
                </span>
              </div>

              <div className="flex items-center gap-2 font-medium text-zinc-600 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Seu site no ar com visual profissional</span>
              </div>
            </div>

            {/* Mockup Preview Image */}
            <div className="relative w-full h-64 sm:h-96 rounded-2xl overflow-hidden bg-zinc-100">
              <Image
                src={hero.heroMockupUrl}
                alt="Exemplo de site limpo e moderno"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white p-3 rounded-xl bg-black/40 backdrop-blur-md">
                <span className="text-xs sm:text-sm font-semibold">
                  Carregamento instantâneo no celular e computador
                </span>
                <span className="text-xs font-mono bg-white/20 px-2.5 py-1 rounded-full">
                  100% Responsivo
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
