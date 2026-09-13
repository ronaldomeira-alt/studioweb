"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CaseStudy } from "@/lib/types";

interface PortfolioCasesProps {
  cases: CaseStudy[];
}

export const PortfolioCases: React.FC<PortfolioCasesProps> = ({ cases }) => {
  return (
    <section id="cases" className="py-24 md:py-32 bg-[#04060A] border-t border-white/[0.08] apple-grid relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-16">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-300 bg-white/[0.05] border border-white/10 px-3.5 py-1 rounded-full">
            Projetos Selecionados
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Excelência em cada detalhe.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Conheça a experiência visual entregue a marcas parceiras.
          </p>
        </div>

        {/* 3 Cases */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl glass-apple overflow-hidden group flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full h-52 overflow-hidden bg-zinc-900">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C121E] via-transparent to-transparent"></div>
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-mono font-medium text-white bg-black/75 px-2.5 py-1 rounded-full border border-white/15 backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-emerald-400 font-mono">
                    {item.result}
                  </p>
                  <p className="text-xs text-zinc-300 leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                <span>Next.js • Tailwind</span>
                <span className="text-emerald-400 font-semibold">0.5s TTFB</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
