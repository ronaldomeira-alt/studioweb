"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CaseStudy } from "@/lib/types";
import { Sparkles, ExternalLink } from "lucide-react";

interface PortfolioCasesProps {
  cases: CaseStudy[];
}

export const PortfolioCases: React.FC<PortfolioCasesProps> = ({ cases }) => {
  return (
    <section className="py-20 md:py-28 bg-white border-t border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
            Trabalhos Recentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight">
            Exemplos de sites entregues com sucesso.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600">
            Veja como fica a apresentação visual de marcas que confiaram na StudioWeb.
          </p>
        </div>

        {/* Grid of clean case cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {cases.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-3xl border border-zinc-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full h-52 overflow-hidden bg-zinc-100">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="text-[11px] font-semibold text-zinc-800 bg-white/95 px-3 py-1 rounded-full shadow-xs">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold text-zinc-900 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-emerald-700 font-semibold">
                    {item.result}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
                <span>Visual Limpo e Elegante</span>
                <span className="text-blue-600 font-semibold">100% Celular</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
