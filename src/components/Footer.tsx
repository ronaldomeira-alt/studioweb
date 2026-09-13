import React from "react";
import Link from "next/link";
import { ContactInfo } from "@/lib/types";
import { Lock, Heart, Shield, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  contact: ContactInfo;
}

export const Footer: React.FC<FooterProps> = ({ contact }) => {
  return (
    <footer className="border-t border-white/10 bg-[#07090E] text-zinc-400 py-16 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1.5px]">
                <div className="w-full h-full bg-[#090A0F] rounded-[6px] flex items-center justify-center font-black text-cyan-400 text-sm">
                  SW
                </div>
              </div>
              <span className="text-xl font-black text-white">
                Studio<span className="text-cyan-400">Web</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400">
              Desenvolvimento de sites de alta performance, landing pages magnéticas e
              sistemas web sob medida com autonomia total para o cliente.
            </p>
            <div className="text-xs text-emerald-400 flex items-center gap-1.5 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Sistemas 100% operacionais</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#servicos" className="hover:text-cyan-400 transition-colors">
                  Serviços & Modelos
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-cyan-400 transition-colors">
                  Diferenciais Técnicos
                </a>
              </li>
              <li>
                <a href="#painel" className="hover:text-cyan-400 transition-colors">
                  Demonstração do Painel
                </a>
              </li>
              <li>
                <a href="#cases" className="hover:text-cyan-400 transition-colors">
                  Cases & Resultados
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-cyan-400 transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-cyan-400 transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Atendimento Direto
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-zinc-200">{contact.whatsappDisplay}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{contact.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{contact.location}</span>
              </li>
              <li className="text-[11px] text-zinc-400 pt-1">
                {contact.workingHours}
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Admin Link */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Área Exclusiva
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Clientes StudioWeb têm acesso a um painel seguro para gerenciar seus dados
              e conteúdos.
            </p>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-zinc-300 hover:text-cyan-300 transition-all group"
            >
              <Lock className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span>Acessar Painel do Proprietário</span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
          <div>
            &copy; {new Date().getFullYear()} StudioWeb Tecnologia & Performance. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>Desenvolvido com Next.js 16 & Tailwind CSS</span>
            <span>•</span>
            <Link href="/admin/login" className="hover:text-cyan-400 transition-colors">
              /admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
