"use client";

import React from "react";
import { motion } from "framer-motion";
import { MetricItem } from "@/lib/types";
import { AnimatedCounter } from "./AnimatedCounter";

interface MetricsBarProps {
  metrics: MetricItem[];
}

export const MetricsBar: React.FC<MetricsBarProps> = () => {
  return (
    <section className="py-14 border-y border-white/[0.08] bg-[#04060A] apple-grid relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {/* 1 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center p-5 rounded-3xl glass-apple"
          >
            <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-mono">
              +<AnimatedCounter end={140} duration={1600} />
            </div>
            <div className="text-xs font-semibold text-zinc-200 mt-1">
              Marcas Atendidas
            </div>
            <div className="text-[11px] text-zinc-400 mt-0.5">
              Em todo o Brasil
            </div>
          </motion.div>

          {/* 2 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center p-5 rounded-3xl glass-apple"
          >
            <div className="text-3xl sm:text-4xl font-bold tracking-tight text-emerald-400 font-mono">
              0.5s
            </div>
            <div className="text-xs font-semibold text-zinc-200 mt-1">
              Abertura Imediata
            </div>
            <div className="text-[11px] text-zinc-400 mt-0.5">
              Sem espera
            </div>
          </motion.div>

          {/* 3 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-center p-5 rounded-3xl glass-apple"
          >
            <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-mono">
              <AnimatedCounter end={100} duration={1800} suffix="%" />
            </div>
            <div className="text-xs font-semibold text-zinc-200 mt-1">
              Autonomia do Dono
            </div>
            <div className="text-[11px] text-zinc-400 mt-0.5">
              Painel próprio incluso
            </div>
          </motion.div>

          {/* 4 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-center p-5 rounded-3xl glass-apple"
          >
            <div className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-200 font-mono">
              R$ 0
            </div>
            <div className="text-xs font-semibold text-zinc-200 mt-1">
              Mensalidade
            </div>
            <div className="text-[11px] text-zinc-400 mt-0.5">
              Investimento único
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
