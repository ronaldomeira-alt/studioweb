"use client";

import React from "react";
import { ServiceItem, ContactInfo } from "@/lib/types";
import { Check, ArrowRight, Sparkles, MessageCircle, Clock } from "lucide-react";

interface ServicesSectionProps {
  services: ServiceItem[];
  contact: ContactInfo;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  contact,
}) => {
  return (
    <section id="servicos" className="py-24 md:py-32 relative">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Nossos Modelos de Alta Performance
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            Soluções sob medida para o seu momento de negócio.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Sem templates genéricos e sem código amador. Cada projeto é arquitetado
            com Next.js para maximizar sua credibilidade e vendas.
          </p>
        </div>

        {/* 3 Main Services Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {services.map((service) => {
            const waCustomText = `Olá StudioWeb! Gostaria de um orçamento detalhado para o serviço de "${service.title}".`;
            const waServiceLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
              waCustomText
            )}`;

            return (
              <div
                key={service.id}
                className={`relative rounded-3xl flex flex-col justify-between transition-all duration-300 group ${
                  service.isPopular
                    ? "bg-gradient-to-b from-[#131B30] to-[#0A0D17] border-2 border-cyan-500/60 shadow-2xl shadow-cyan-500/20 lg:-translate-y-3"
                    : "bg-[#0E1322]/80 backdrop-blur-xl border border-white/10 hover:border-white/20 hover:bg-[#11172A]"
                }`}
              >
                {/* Popular Badge */}
                {service.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                    <span
                      className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg ${
                        service.isPopular
                          ? "bg-gradient-to-r from-cyan-400 to-indigo-500 text-[#090A0F]"
                          : "bg-white/10 text-cyan-300 border border-white/15 backdrop-blur-md"
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Title & Tagline */}
                  <div className="space-y-2 mb-6 pt-2">
                    <h3 className="text-2xl font-black text-white group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-cyan-400 font-medium">
                      {service.tagline}
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed pt-2">
                      {service.description}
                    </p>
                  </div>

                  {/* Pricing Box */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5 mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-white">
                        {service.price}
                      </span>
                      <span className="text-xs text-zinc-400">{service.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-2 font-mono">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{service.deliveryTime}</span>
                    </div>
                  </div>

                  {/* Ideal for tag */}
                  <div className="text-xs text-zinc-400 mb-6 pb-6 border-b border-white/10">
                    <span className="font-semibold text-zinc-300">Ideal para: </span>
                    {service.idealFor}
                  </div>

                  {/* Features checklist */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      O que está incluso:
                    </span>
                    <ul className="space-y-2.5">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                          <div className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="p-8 pt-0">
                  <a
                    href={waServiceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm transition-all duration-300 ${
                      service.isPopular
                        ? "bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/30"
                        : "bg-white/10 hover:bg-white/15 text-white border border-white/10 hover:border-cyan-500/40"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Contratar Este Modelo</span>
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
