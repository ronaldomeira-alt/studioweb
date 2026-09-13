import React from "react";
import { TechnicalFeature } from "@/lib/types";
import { DynamicIcon } from "./DynamicIcon";
import { Check, X, ShieldAlert, Zap } from "lucide-react";

interface TechnicalComparisonProps {
  features: TechnicalFeature[];
}

export const TechnicalComparison: React.FC<TechnicalComparisonProps> = ({
  features,
}) => {
  return (
    <section id="diferenciais" className="py-24 md:py-32 relative bg-[#090C14]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            Engenharia de Software Superior
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            Por que um site StudioWeb vende mais que plataformas comuns?
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Cada fração de segundo a mais para carregar uma página reduz sua taxa de
            conversão em até 20%. Nós eliminamos todo o peso inútil da web tradicional.
          </p>
        </div>

        {/* Comparison Table / Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* StudioWeb Side */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-cyan-950/30 via-[#0D1527] to-[#0A0E1A] border-2 border-cyan-500/40 shadow-xl shadow-cyan-950/30">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  O Padrão StudioWeb
                </span>
                <h3 className="text-2xl font-black text-white mt-1">Next.js 16 + Código Limpo</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                ✓
              </div>
            </div>

            <ul className="space-y-4 pt-6">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Carregamento em menos de 0.6 segundo</strong>
                  <span className="text-xs text-zinc-300">
                    Seus clientes não desistem antes da página carregar.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Painel interno intuitivo sem quebrar layout</strong>
                  <span className="text-xs text-zinc-300">
                    Você edita fotos e textos em segundos com campos protegidos.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Zero mensalidades abusivas de plugins</strong>
                  <span className="text-xs text-zinc-300">
                    Sem surpresas com renovações de plugins que travam o site.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Segurança à prova de invasões comuns</strong>
                  <span className="text-xs text-zinc-300">
                    Arquitetura estática e serverless imune a ataques de injeção comuns em WordPress.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Common CMS Side */}
          <div className="p-8 rounded-3xl bg-[#0A0D15]/60 border border-white/5 opacity-85">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                  Plataformas Tradicionais
                </span>
                <h3 className="text-2xl font-black text-zinc-300 mt-1">WordPress, Wix e Construtores</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center font-bold">
                ✕
              </div>
            </div>

            <ul className="space-y-4 pt-6">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-zinc-300 text-sm block">Lentidão crônica (3 a 8 segundos)</strong>
                  <span className="text-xs text-zinc-400">
                    Perda massiva de tráfego pago nos primeiros segundos.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-zinc-300 text-sm block">Painel confuso que desconfigura tudo</strong>
                  <span className="text-xs text-zinc-400">
                    Um clique no lugar errado destrói o alinhamento de todo o site.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-zinc-300 text-sm block">Dezenas de plugins com falhas constantes</strong>
                  <span className="text-xs text-zinc-400">
                    Tela branca de erro após atualizações automáticas.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-zinc-300 text-sm block">Vulnerabilidades de segurança frequentes</strong>
                  <span className="text-xs text-zinc-400">
                    Alvos preferidos de bots com spams e invasões em bancos de dados.
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat) => (
            <div
              key={feat.id}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 hover:bg-white/[0.04] transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <DynamicIcon name={feat.iconName} className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                  {feat.tag}
                </span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {feat.title}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
