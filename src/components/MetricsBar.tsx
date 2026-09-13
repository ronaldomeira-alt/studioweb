"use client";

import React from "react";
import { MetricItem } from "@/lib/types";
import { AnimatedCounter } from "./AnimatedCounter";
import { Smile, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

interface MetricsBarProps {
  metrics: MetricItem[];
}

export const MetricsBar: React.FC<MetricsBarProps> = () => {
  return (
    <section className="py-12 border-y border-zinc-200/80 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Metric 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center p-4 rounded-2xl bg-zinc-50/80 border border-zinc-100"
          >
            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-2">
              <Smile className="w-5 h-5" />
            </div>
            <div className="text-3xl font-black text-zinc-900 tracking-tight">
              +<AnimatedCounter end={140} duration={1500} />
            </div>
            <div className="text-xs font-bold text-zinc-800 mt-1">
              Empresas Atendidas
            </div>
            <div className="text-[11px] text-zinc-500 mt-0.5">
              Clientes satisfeitos em todo o Brasil
            </div>
          </motion.div>

          {/* Metric 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center p-4 rounded-2xl bg-zinc-50/80 border border-zinc-100"
          >
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-2">
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-3xl font-black text-zinc-900 tracking-tight">
              <AnimatedCounter end={5} duration={1200} /> Dias
            </div>
            <div className="text-xs font-bold text-zinc-800 mt-1">
              Prazo Médio
            </div>
            <div className="text-[11px] text-zinc-500 mt-0.5">
              Entrega ágil para você começar logo
            </div>
          </motion.div>

          {/* Metric 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center p-4 rounded-2xl bg-zinc-50/80 border border-zinc-100"
          >
            <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-2">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-3xl font-black text-zinc-900 tracking-tight">
              <AnimatedCounter end={100} duration={1800} suffix="%" />
            </div>
            <div className="text-xs font-bold text-zinc-800 mt-1">
              Autonomia Total
            </div>
            <div className="text-[11px] text-zinc-500 mt-0.5">
              Você mesmo edita textos e fotos
            </div>
          </motion.div>

          {/* Metric 4 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center p-4 rounded-2xl bg-zinc-50/80 border border-zinc-100"
          >
            <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="text-3xl font-black text-zinc-900 tracking-tight">
              R$ 0
            </div>
            <div className="text-xs font-bold text-zinc-800 mt-1">
              Mensalidade de Plataforma
            </div>
            <div className="text-[11px] text-zinc-500 mt-0.5">
              Sem cobranças misteriosas
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
