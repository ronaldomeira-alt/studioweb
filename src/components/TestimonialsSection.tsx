import React from "react";
import Image from "next/image";
import { TestimonialItem } from "@/lib/types";
import { Star, MessageSquareQuote, CheckCircle } from "lucide-react";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials,
}) => {
  const visibleItems = testimonials.filter((item) => item.visible);

  return (
    <section id="depoimentos" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            Depoimentos Verificados
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            O que nossos clientes dizem sobre a experiência.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Satisfação comprovada de quem investiu em design profissional e tecnologia
            rápida para o seu negócio.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-[#0D1220]/80 backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Metric pill if available */}
                {item.metricHighlight && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
                    <CheckCircle className="w-3 h-3" />
                    <span>{item.metricHighlight}</span>
                  </div>
                )}

                {/* Content */}
                <p className="text-sm text-zinc-300 leading-relaxed italic">
                  &ldquo;{item.content}&rdquo;
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-white/10">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-cyan-500/40 bg-zinc-800 shrink-0">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-zinc-400">
                    {item.role} • <span className="text-zinc-300">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
