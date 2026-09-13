import React from "react";
import { TechnicalFeature } from "@/lib/types";
import { DynamicIcon } from "./DynamicIcon";
import { Check, X, Shield, Sparkles, HeartHandshake } from "lucide-react";

interface TechnicalComparisonProps {
  features: TechnicalFeature[];
}

export const TechnicalComparison: React.FC<TechnicalComparisonProps> = ({
  features,
}) => {
  return (
    <section id="diferenciais" className="py-24 md:py-32 relative bg-[#070A12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-widest">
            <HeartHandshake className="w-3.5 h-3.5 text-cyan-400" />
            Tranquilidade, Respeito & Prestígio
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            A diferença brutal entre ter um site comum e uma{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-400">
              máquina de autoridade
            </span>
            .
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            Criar um site não é apenas juntar textos e fotos na internet. É criar a embalagem de luxo
            que faz seu cliente olhar para a sua empresa e concluir: &ldquo;Eles são os melhores&rdquo;.
          </p>
        </div>

        {/* Comparison Table / Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* StudioWeb Side */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-cyan-950/40 via-[#0D162B] to-[#0A0E1C] border-2 border-cyan-500/50 shadow-2xl shadow-cyan-950/40">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  A Experiência StudioWeb
                </span>
                <h3 className="text-2xl font-black text-white mt-1">Paz de Espírito & Alto Padrão</h3>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">
                ✓
              </div>
            </div>

            <ul className="space-y-4 pt-6">
              <li className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Abre instantaneamente em menos de 1 segundo</strong>
                  <span className="text-xs text-zinc-300">
                    O cliente não se cansa nem desiste. Ele entra, se encanta e entra em contato.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Orgulho visceral de compartilhar seu link</strong>
                  <span className="text-xs text-zinc-300">
                    Envie seu site para clientes VIPs com a cabeça erguida, sabendo que vai impressionar.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Você é o dono real do seu site</strong>
                  <span className="text-xs text-zinc-300">
                    Painel intuitivo sem pegadinhas. Mude telefones, textos e fotos quando quiser.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Zero taxas escondidas e sem sustos</strong>
                  <span className="text-xs text-zinc-300">
                    Sem mensalidades misteriosas de plugins que quebram o site do nada.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Common CMS Side */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#090C15]/70 border border-white/5 opacity-80">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                  O Mercado Tradicional
                </span>
                <h3 className="text-2xl font-black text-zinc-300 mt-1">Sites Genéricos e WordPress</h3>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center font-bold">
                ✕
              </div>
            </div>

            <ul className="space-y-4 pt-6">
              <li className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-zinc-300 text-sm block">Lentidão que irrita e expulsa clientes</strong>
                  <span className="text-xs text-zinc-400">
                    A cada 2 segundos de espera, você perde metade das pessoas que clicaram no seu anúncio.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-zinc-300 text-sm block">Vergonha de mostrar o site desatualizado</strong>
                  <span className="text-xs text-zinc-400">
                    O site parece ter sido feito há 10 anos atrás, diminuindo o valor do seu trabalho.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-zinc-300 text-sm block">Dependência crônica de freelancers enrolados</strong>
                  <span className="text-xs text-zinc-400">
                    Você pede para trocar uma foto e fica semanas esperando resposta.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-zinc-300 text-sm block">Medo constante de tela branca e erros</strong>
                  <span className="text-xs text-zinc-400">
                    Basta um plugin atualizar para o site sair do ar no meio de uma campanha.
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Feature Grid with Emotional Focus */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat) => (
            <div
              key={feat.id}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/40 hover:bg-white/[0.04] transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <DynamicIcon name={feat.iconName} className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                  {feat.tag}
                </span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {feat.title}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
