import React from "react";
import Image from "next/image";
import { CaseStudy } from "@/lib/types";
import { Sparkles, TrendingUp, ExternalLink } from "lucide-react";

interface PortfolioCasesProps {
  cases: CaseStudy[];
}

export const PortfolioCases: React.FC<PortfolioCasesProps> = ({ cases }) => {
  return (
    <section id="cases" className="py-24 md:py-32 relative bg-[#080B13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Cases & Resultados Reais
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            Projetos que geram faturamento comprovado.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Conheça alguns dos sites e landing pages construídos pela StudioWeb para
            empresas que exigem estética impecável e velocidade extrema.
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-[#0D1221] border border-white/10 overflow-hidden flex flex-col justify-between group hover:border-cyan-500/40 transition-all duration-300 shadow-xl hover:shadow-cyan-950/30"
            >
              <div>
                {/* Image Container */}
                <div className="relative w-full h-56 overflow-hidden bg-zinc-900">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1221] via-transparent to-transparent"></div>
                  <div className="absolute top-3 right-3">
                    <span className="text-[11px] font-semibold text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-lg">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{item.result}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom Tag */}
              <div className="px-6 pb-6 pt-2 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                <span>Tecnologia: Next.js + Tailwind</span>
                <span className="text-cyan-400 font-mono">0.4s TTFB</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
