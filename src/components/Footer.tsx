import React from "react";
import Link from "next/link";
import { ContactInfo } from "@/lib/types";
import { Phone, Mail, MapPin, Lock } from "lucide-react";

interface FooterProps {
  contact: ContactInfo;
}

export const Footer: React.FC<FooterProps> = ({ contact }) => {
  return (
    <footer className="bg-[#05070B] border-t border-white/[0.06] text-zinc-400 py-16 text-xs apple-grid">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-white font-bold text-xs">
                SW
              </div>
              <span className="text-sm font-semibold text-white tracking-tight">
                Studio<span className="text-zinc-400">Web</span>
              </span>
            </div>
            <p className="text-zinc-500 leading-relaxed text-[11px]">
              Design de alta precisão, carregamento sub-segundo e autonomia total para empresas que exigem excelência.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-2">
            <span className="font-semibold text-white uppercase tracking-wider text-[10px] block mb-2">
              Navegação
            </span>
            <ul className="space-y-1.5 text-zinc-400">
              <li>
                <a href="#modelos" className="hover:text-white transition-colors">
                  Modelos & Preços
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-white transition-colors">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#painel" className="hover:text-white transition-colors">
                  Painel Administrativo
                </a>
              </li>
              <li>
                <a href="#cases" className="hover:text-white transition-colors">
                  Projetos
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Dúvidas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-2">
            <span className="font-semibold text-white uppercase tracking-wider text-[10px] block mb-2">
              Atendimento
            </span>
            <ul className="space-y-2 text-zinc-400">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-zinc-300 font-mono">{contact.whatsappDisplay}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-zinc-400" />
                <span>{contact.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-zinc-400 mt-0.5" />
                <span>{contact.location}</span>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-3">
            <span className="font-semibold text-white uppercase tracking-wider text-[10px] block">
              Área do Proprietário
            </span>
            <p className="text-zinc-500 text-[11px]">
              Acesse seu painel exclusivo para gerenciar textos, fotos e telefones.
            </p>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 text-zinc-300 text-xs transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Acessar Painel (/admin)</span>
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-zinc-500 text-[11px] gap-3">
          <div>
            &copy; {new Date().getFullYear()} StudioWeb. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4 text-zinc-500 font-mono">
            <span>Next.js 16</span>
            <span>•</span>
            <Link href="/admin/login" className="hover:text-white transition-colors">
              /admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
