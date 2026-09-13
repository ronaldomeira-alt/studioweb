import React from "react";
import { MetricItem } from "@/lib/types";
import { DynamicIcon } from "./DynamicIcon";

interface MetricsBarProps {
  metrics: MetricItem[];
}

export const MetricsBar: React.FC<MetricsBarProps> = ({ metrics }) => {
  return (
    <section className="py-12 border-y border-white/5 bg-[#0A0D16]/60 backdrop-blur-xl relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {metrics.map((item) => (
            <div
              key={item.id}
              className="relative p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <DynamicIcon name={item.iconName} className="w-4 h-4" />
                </div>
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  {item.value}
                </span>
              </div>
              <div className="text-sm font-semibold text-zinc-200">{item.label}</div>
              <div className="text-xs text-zinc-400 mt-0.5 leading-snug">
                {item.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
