"use client";

import React from "react";
import { ServiceItem, ContactInfo } from "@/lib/types";
import { Check, ArrowRight, Sparkles, MessageCircle, Clock, Crown, Flame } from "lucide-react";

interface ServicesSectionProps {
  services: ServiceItem[];
  contact: ContactInfo;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  contact,
}) => {
  return (
    <section id="servicos" className="py-24 md:py-36 relative bg-[#06080E]">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none -z-10 animate-aurora"></div>
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            Investimento em Alto Prestígio
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Escolha o formato ideal para transformar sua marca em uma{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-400">
              referência irresistível
            </span>
            .
          </h2>

          <p className="text-base sm:text-lg text-zinc-300">
            Cada projeto é construído artesanalmente como uma joia visual. Não usamos modelos prontos
            nem estruturas batidas.
          </p>
        </div>

        {/* 3 Main Services Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {services.map((service) => {
            const waCustomText = `Olá StudioWeb! Gostaria de conversar sobre o modelo "${service.title}" para minha empresa.`;
            const waServiceLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
              waCustomText
            )}`;

            return (
              <div
                key={service.id}
                className={`relative rounded-3xl flex flex-col justify-between transition-all duration-500 group ${
                  service.isPopular
                    ? "bg-gradient-to-b from-[#151D36] via-[#0D1426] to-[#0A0E1A] border-2 border-cyan-400/60 shadow-2xl shadow-cyan-500/25 lg:-translate-y-4"
                    : "bg-[#0C1120]/80 backdrop-blur-2xl border border-white/10 hover:border-white/25 hover:bg-[#10172B]"
                }`}
              >
                {/* Popular Badge */}
                {service.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span
                      className={`px-5 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-xl flex items-center gap-1.5 ${
                        service.isPopular
                          ? "bg-gradient-to-r from-amber-400 via-cyan-300 to-indigo-400 text-[#06080E]"
                          : "bg-[#0E1528] text-cyan-300 border border-cyan-500/40 backdrop-blur-xl"
                      }`}
                    >
                      {service.isPopular && <Flame className="w-3.5 h-3.5 fill-current" />}
                      <span>{service.badge}</span>
                    </span>
                  </div>
                )}

                <div className="p-8 sm:p-9">
                  {/* Title & Tagline */}
                  <div className="space-y-2 mb-6 pt-3">
                    <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-cyan-300 font-semibold leading-snug">
                      {service.tagline}
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed pt-2">
                      {service.description}
                    </p>
                  </div>

                  {/* Pricing Box */}
                  <div className="p-5 rounded-2xl bg-black/50 border border-white/10 mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black text-white">
                        {service.price}
                      </span>
                      <span className="text-xs text-zinc-400">{service.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-emerald-300 mt-2 font-medium">
                      <Clock className="w-4 h-4 text-emerald-400" />
                      <span>{service.deliveryTime}</span>
                    </div>
                  </div>

                  {/* Ideal for tag */}
                  <div className="text-xs text-zinc-400 mb-6 pb-6 border-b border-white/10">
                    <span className="font-bold text-zinc-200">Perfeito para: </span>
                    {service.idealFor}
                  </div>

                  {/* Features checklist */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-300 block">
                      O que está incluído para você:
                    </span>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                          <div className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </div>
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="p-8 sm:p-9 pt-0">
                  <a
                    href={waServiceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl font-bold text-sm transition-all duration-300 shadow-xl ${
                      service.isPopular
                        ? "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white shadow-emerald-500/30 transform hover:-translate-y-0.5"
                        : "bg-white/10 hover:bg-white/15 text-white border border-white/15 hover:border-cyan-400/50"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 fill-white/20" />
                    <span>Quero Este Modelo no WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
