"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TestimonialItem } from "@/lib/types";
import { Star, CheckCircle2 } from "lucide-react";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials,
}) => {
  const visible = testimonials.filter((t) => t.visible);

  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-[#04060A] border-t border-white/[0.08] apple-grid relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-16">
          <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-3.5 py-1 rounded-full">
            Avaliações Verificadas
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            A opinião de quem já está no ar.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Satisfação comprovada de ponta a ponta.
          </p>
        </div>

        {/* Testimonials cards with frosted glass */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visible.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-7 rounded-3xl glass-apple flex flex-col justify-between"
            >
              <div className="space-y-3.5">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {item.metricHighlight && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    {item.metricHighlight}
                  </span>
                )}

                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed italic">
                  &ldquo;{item.content}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 mt-5 border-t border-white/10">
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20 bg-zinc-800 shrink-0">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{item.name}</h4>
                  <p className="text-[11px] text-zinc-400">
                    {item.role} • {item.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
