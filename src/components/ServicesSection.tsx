"use client";

import React from "react";
import { motion } from "framer-motion";
import { ServiceItem, ContactInfo } from "@/lib/types";
import { Check, ArrowRight, MessageCircle, Clock, Sparkles, Star } from "lucide-react";

interface ServicesSectionProps {
  services: ServiceItem[];
  contact: ContactInfo;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  contact,
}) => {
  return (
    <section id="modelos" className="py-20 md:py-28 bg-[#FAFAFB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
            Preços Claros e Sem Pegadinhas
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight">
            Escolha o modelo perfeito para você.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600">
            Desenvolvimento completo com design moderno, adaptação para celular e painel
            próprio para você editar quando quiser.
          </p>
        </div>

        {/* 3 Services Cards Grid with framer-motion */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {services.map((service, index) => {
            const waCustomText = `Olá StudioWeb! Gostaria de conversar sobre o modelo "${service.title}" para a minha empresa.`;
            const waServiceLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
              waCustomText
            )}`;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between bg-white border transition-all duration-300 ${
                  service.isPopular
                    ? "border-blue-500 shadow-xl shadow-blue-500/10 lg:-translate-y-2"
                    : "border-zinc-200/80 shadow-sm hover:shadow-lg hover:border-zinc-300"
                }`}
              >
                {/* Popular Badge */}
                {service.badge && (
                  <div className="absolute -top-3 left-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        service.isPopular
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                          : "bg-zinc-100 text-zinc-700 border border-zinc-200"
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Title & Tagline */}
                  <div className="space-y-1.5 mb-5 pt-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-zinc-900">
                      {service.title}
                    </h3>
                    <p className="text-xs font-medium text-blue-600">
                      {service.tagline}
                    </p>
                    <p className="text-xs text-zinc-500 pt-1 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Price block */}
                  <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 mb-6">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-black text-zinc-900">
                        {service.price}
                      </span>
                      <span className="text-xs text-zinc-500 font-medium">
                        {service.period}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium mt-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{service.deliveryTime}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                      O que está incluso:
                    </span>
                    <ul className="space-y-2 text-xs text-zinc-700">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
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
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl font-bold text-xs sm:text-sm transition-all duration-300 shadow-sm ${
                      service.isPopular
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20"
                        : "bg-zinc-900 hover:bg-zinc-800 text-white"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 fill-white/20" />
                    <span>Tirar Dúvidas no WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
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
