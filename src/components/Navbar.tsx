"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ContactInfo } from "@/lib/types";
import { ArrowRight, Menu, X, MessageCircle } from "lucide-react";

interface NavbarProps {
  contact: ContactInfo;
}

export const Navbar: React.FC<NavbarProps> = ({ contact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultMessage
  )}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#05070B]/80 backdrop-blur-2xl border-b border-white/[0.06] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-white font-bold text-xs group-hover:border-emerald-500/50 transition-colors">
            SW
          </div>
          <span className="text-sm font-semibold tracking-tight text-white">
            Studio<span className="text-zinc-400">Web</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-zinc-400">
          <a href="#modelos" className="hover:text-white transition-colors duration-200">
            Modelos
          </a>
          <a href="#diferenciais" className="hover:text-white transition-colors duration-200">
            Diferenciais
          </a>
          <a href="#painel" className="hover:text-white transition-colors duration-200">
            Painel
          </a>
          <a href="#cases" className="hover:text-white transition-colors duration-200">
            Projetos
          </a>
          <a href="#depoimentos" className="hover:text-white transition-colors duration-200">
            Clientes
          </a>
          <a href="#faq" className="hover:text-white transition-colors duration-200">
            FAQ
          </a>
        </nav>

        {/* WhatsApp Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white bg-emerald-600/90 hover:bg-emerald-500 border border-emerald-500/30 transition-all duration-300 shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Iniciar no WhatsApp</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-white"
          aria-label="Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#070A10]/95 backdrop-blur-2xl border-b border-white/10 px-4 py-5 space-y-3">
          <nav className="flex flex-col space-y-2 text-sm font-medium text-zinc-300">
            <a href="#modelos" onClick={() => setMobileOpen(false)} className="py-2">
              Modelos & Preços
            </a>
            <a href="#diferenciais" onClick={() => setMobileOpen(false)} className="py-2">
              Diferenciais
            </a>
            <a href="#painel" onClick={() => setMobileOpen(false)} className="py-2">
              Painel
            </a>
            <a href="#cases" onClick={() => setMobileOpen(false)} className="py-2">
              Projetos
            </a>
            <a href="#depoimentos" onClick={() => setMobileOpen(false)} className="py-2">
              Clientes
            </a>
            <a href="#faq" onClick={() => setMobileOpen(false)} className="py-2">
              Perguntas Frequentes
            </a>
          </nav>
          <div className="pt-2">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-white bg-emerald-600"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
