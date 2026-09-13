import React from "react";
import Link from "next/link";
import { ContactInfo } from "@/lib/types";
import { Phone, Mail, MapPin, Lock, Heart } from "lucide-react";

interface FooterProps {
  contact: ContactInfo;
}

export const Footer: React.FC<FooterProps> = ({ contact }) => {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200/80 text-zinc-600 py-14 text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                SW
              </div>
              <span className="text-lg font-bold text-zinc-900">
                Studio<span className="text-blue-600">Web</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Criação de sites profissionais com carinho, visual moderno e autonomia
              total para você mesmo editar fotos e textos.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-2.5 text-xs">
            <span className="font-bold text-zinc-900 uppercase tracking-wider block mb-2">
              Navegação
            </span>
            <ul className="space-y-2">
              <li>
                <a href="#modelos" className="hover:text-blue-600 transition-colors">
                  Modelos & Preços
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-blue-600 transition-colors">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#painel" className="hover:text-blue-600 transition-colors">
                  Seu Painel
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-blue-600 transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-blue-600 transition-colors">
                  Dúvidas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-2.5 text-xs">
            <span className="font-bold text-zinc-900 uppercase tracking-wider block mb-2">
              Contato Direto
            </span>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span className="font-semibold text-zinc-800">
                  {contact.whatsappDisplay}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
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
            <span className="font-bold text-zinc-900 uppercase tracking-wider block text-xs">
              Área do Cliente
            </span>
            <p className="text-xs text-zinc-500">
              Já é nosso cliente? Acesse o painel para atualizar suas fotos e frases.
            </p>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-zinc-200 text-xs font-semibold text-zinc-700 hover:text-blue-600 hover:border-blue-300 transition-all shadow-xs"
            >
              <Lock className="w-3.5 h-3.5 text-blue-600" />
              <span>Acessar Painel (/admin)</span>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-3">
          <div>
            &copy; {new Date().getFullYear()} StudioWeb. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <span>Desenvolvido com carinho para você</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
