"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { HeroContent, ContactInfo } from "@/lib/types";
import { MessageCircle, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

interface HeroProps {
  hero: HeroContent;
  contact: ContactInfo;
}

export const Hero: React.FC<HeroProps> = ({ hero, contact }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax and smooth scroll-driven transformation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultMessage
  )}`;

  return (
    <section
      ref={containerRef}
      className="relative pt-32 pb-24 md:pt-44 md:pb-36 overflow-hidden apple-grid"
    >
      {/* Deep Emerald & Deep Blue subtle ambient lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] glow-deep-emerald pointer-events-none -z-10 opacity-70"></div>
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] glow-deep-blue pointer-events-none -z-10 opacity-60"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Subtle Pill Tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300 text-xs font-medium mb-6 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>{hero.badge}</span>
        </motion.div>

        {/* Minimalist Apple-style Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08]"
        >
          {hero.titleLine1}{" "}
          <span className="text-apple-title">{hero.titleHighlight}</span>
          <br />
          <span className="text-zinc-400 text-2xl sm:text-4xl md:text-5xl font-medium block mt-3">
            {hero.titleLine2}
          </span>
        </motion.h1>

        {/* Concise Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-base sm:text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed"
        >
          {hero.subtitle}
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/30 transition-all duration-300 shadow-lg shadow-emerald-950/40"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{hero.ctaPrimaryText}</span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-200" />
          </a>

          <a
            href="#modelos"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-medium text-zinc-300 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md"
          >
            <span>{hero.ctaSecondaryText}</span>
          </a>
        </motion.div>

        {/* Micro reassurance badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-500"
        >
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            Sem mensalidades
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            Painel próprio incluso
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            Entrega a partir de 5 dias
          </span>
        </motion.div>

        {/* Apple-style Smooth Scroll Mockup */}
        <motion.div
          style={{ scale, opacity, y }}
          className="mt-14 relative max-w-4xl mx-auto"
        >
          <div className="rounded-3xl p-2 sm:p-3 bg-gradient-to-b from-white/10 via-white/[0.03] to-transparent border border-white/10 shadow-2xl shadow-black/80">
            <div className="rounded-2xl bg-[#090C14] overflow-hidden border border-white/5">
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#07090F] border-b border-white/5 text-xs text-zinc-500">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  <span className="ml-2 font-mono text-[11px] text-zinc-400 hidden sm:inline">
                    https://suaempresa.com.br
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>0.5s Carregamento</span>
                </div>
              </div>

              {/* Image Preview with Slow Cinematic Zoom */}
              <div className="relative w-full h-64 sm:h-96 bg-zinc-900 overflow-hidden">
                <Image
                  src={hero.heroMockupUrl}
                  alt="Site StudioWeb"
                  fill
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090C14] via-transparent to-transparent"></div>
                
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white bg-black/60 backdrop-blur-xl border border-white/10 p-3 rounded-xl">
                  <span className="font-medium">100% Adaptado para iPhone e Android</span>
                  <span className="text-emerald-400 font-mono">WhatsApp Integrado</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
