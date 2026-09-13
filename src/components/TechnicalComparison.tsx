"use client";

import React from "react";
import { motion } from "framer-motion";
import { TechnicalFeature } from "@/lib/types";
import { DynamicIcon } from "./DynamicIcon";

interface TechnicalComparisonProps {
  features: TechnicalFeature[];
}

export const TechnicalComparison: React.FC<TechnicalComparisonProps> = ({
  features,
}) => {
  return (
    <section id="diferenciais" className="py-24 md:py-32 bg-[#05070B] border-t border-white/[0.06] apple-grid relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-16">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 bg-white/[0.03] border border-white/10 px-3 py-1 rounded-full">
            Diferenciais de Engenharia
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Por que um site StudioWeb é diferente.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Construído com as mesmas tecnologias utilizadas por líderes globais.
          </p>
        </div>

        {/* 6 Clean Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-3xl bento-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 text-emerald-400 flex items-center justify-center">
                    <DynamicIcon name={item.iconName} className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 bg-white/[0.03] px-2.5 py-0.5 rounded-full border border-white/5">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
