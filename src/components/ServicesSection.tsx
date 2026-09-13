"use client";

import React from "react";
import { motion } from "framer-motion";
import { ServiceItem, ContactInfo } from "@/lib/types";
import { Check, ArrowRight, MessageCircle, Clock, Sparkles } from "lucide-react";

interface ServicesSectionProps {
  services: ServiceItem[];
  contact: ContactInfo;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  contact,
}) => {
  return (
    <section id="modelos" className="py-24 md:py-32 bg-[#04060A] apple-grid relative">
      {/* Dynamic ambient backlight */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[500px] glow-ambient-emerald pointer-events-none -z-10 opacity-60"></div>
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[500px] glow-ambient-blue pointer-events-none -z-10 opacity-50"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-16">
          <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-3.5 py-1 rounded-full">
            Modelos Sob Medida
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Três formatos. Uma única taxa.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Tudo incluso: design exclusivo, abertura sub-segundo e painel próprio.
          </p>
        </div>

        {/* 3 Frosted Glass Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {services.map((service, index) => {
            const waCustomText = `Olá StudioWeb! Gostaria de um orçamento para o modelo "${service.title}".`;
            const waServiceLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
              waCustomText
            )}`;

            // Distinctive luminous glassmorphism for each card to break dark-on-dark
            const isFeatured = service.isPopular;
            const isInstitutional = service.id === "institucional";

            const cardStyle = isFeatured
              ? "glass-apple-featured lg:-translate-y-3"
              : isInstitutional
              ? "bg-gradient-to-b from-blue-950/40 via-[#0C1527]/85 to-[#070C16]/90 border border-blue-500/30 border-t-blue-300/60 backdrop-blur-2xl shadow-xl shadow-blue-950/30"
              : "glass-apple";

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 ${cardStyle}`}
              >
                {/* Badge */}
                {service.badge && (
                  <div className="absolute -top-3 left-6">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md ${
                        isFeatured
                          ? "bg-emerald-400 text-black shadow-emerald-500/30"
                          : isInstitutional
                          ? "bg-blue-500 text-white shadow-blue-500/30"
                          : "bg-white/15 text-white border border-white/20"
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Title & Tagline */}
                  <div className="space-y-1 mb-5 pt-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {service.title}
                    </h3>
                    <p className={`text-xs font-semibold ${
                      isFeatured ? "text-emerald-300" : isInstitutional ? "text-blue-300" : "text-zinc-300"
                    }`}>
                      {service.tagline}
                    </p>
                    <p className="text-xs text-zinc-300 pt-1 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Pricing Box with Luminous Glass Sheen */}
                  <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-md mb-6">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-black text-white font-mono">
                        {service.price}
                      </span>
                      <span className="text-xs text-zinc-300">{service.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-300 font-mono mt-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{service.deliveryTime}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 mb-6">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300 block">
                      Incluso no projeto:
                    </span>
                    <ul className="space-y-2.5 text-xs text-zinc-200">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isFeatured ? "text-emerald-300" : isInstitutional ? "text-blue-300" : "text-emerald-400"
                          }`} />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Button */}
                <div className="pt-2">
                  <a
                    href={waServiceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl font-semibold text-xs transition-all duration-300 shadow-md ${
                      isFeatured
                        ? "bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold shadow-emerald-500/25"
                        : isInstitutional
                        ? "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/25"
                        : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Iniciar no WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
