"use client";

import React from "react";
import { motion } from "framer-motion";
import { TechnicalFeature } from "@/lib/types";
import { DynamicIcon } from "./DynamicIcon";
import { Heart, CheckCircle2, ShieldCheck, Sparkles, Smile } from "lucide-react";

interface TechnicalComparisonProps {
  features: TechnicalFeature[];
}

export const TechnicalComparison: React.FC<TechnicalComparisonProps> = ({
  features,
}) => {
  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-white border-t border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
            A Experiência que Você Procura
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight">
            Criar seu site pode ser uma experiência leve e gostosa.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600">
            Sem reuniões intermináveis, sem cobranças extras no final do mês e sem ficar
            esperando semanas por respostas.
          </p>
        </div>

        {/* 6 Clean Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-3xl bg-zinc-50/70 border border-zinc-200/80 hover:border-blue-300 hover:bg-white hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-2xl bg-white border border-zinc-200/80 text-blue-600 flex items-center justify-center mb-4 shadow-xs group-hover:scale-110 transition-transform">
                <DynamicIcon name={item.iconName} className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
                {item.tag}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-zinc-900 mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
