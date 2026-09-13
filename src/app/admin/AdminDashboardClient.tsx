"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { SiteContent, ServiceItem, TestimonialItem, FaqItem } from "@/lib/types";
import {
  Save,
  LogOut,
  ExternalLink,
  Sparkles,
  FileText,
  DollarSign,
  Phone,
  Image as ImageIcon,
  MessageSquareQuote,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  RefreshCw,
  Sliders,
} from "lucide-react";

interface AdminDashboardClientProps {
  initialContent: SiteContent;
}

type TabType = "hero" | "services" | "contact" | "images" | "testimonials" | "faqs";

export default function AdminDashboardClient({
  initialContent,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [activeTab, setActiveTab] = useState<TabType>("hero");
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  // Helper toast trigger
  const showToast = (text: string, type: "success" | "error" = "success") => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Save changes handler
  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });

      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Erro ao salvar alterações.", "error");
        setSaving(false);
        return;
      }

      setHasChanges(false);
      showToast("Configurações salvas com sucesso! O site já está atualizado.");
    } catch {
      showToast("Erro de conexão ao salvar.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Logout handler
  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };

  // Change tracker wrapper
  const updateContent = (updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => {
      const next = updater(prev);
      return next;
    });
    setHasChanges(true);
  };

  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Admin Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#0B0F19]/90 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1.5px]">
            <div className="w-full h-full bg-[#090A0F] rounded-[6px] flex items-center justify-center font-black text-cyan-400 text-sm">
              SW
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-sm sm:text-base">
                Painel StudioWeb
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                Online
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 hidden sm:block">
              Gerenciamento dinâmico de textos, preços, contatos e banners
            </p>
          </div>
        </div>

        {/* Action bar right */}
        <div className="flex items-center gap-2.5">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ver Site ao Vivo</span>
          </a>

          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white shadow-lg transition-all ${
              hasChanges
                ? "bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-cyan-500/25 animate-pulse"
                : "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20"
            } disabled:opacity-50`}
          >
            {saving ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Salvando...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Salvar Alterações</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleLogout}
            title="Encerrar Sessão"
            className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 border border-white/10 text-zinc-400 hover:text-rose-300 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 flex flex-col lg:flex-row gap-8">
        {/* Navigation Tabs Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 space-y-1.5">
          <button
            onClick={() => setActiveTab("hero")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left ${
              activeTab === "hero"
                ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-300 shadow-md"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Textos & Hero</span>
          </button>

          <button
            onClick={() => setActiveTab("services")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left ${
              activeTab === "services"
                ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-300 shadow-md"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <DollarSign className="w-4 h-4 text-cyan-400" />
            <span>Serviços & Preços</span>
          </button>

          <button
            onClick={() => setActiveTab("contact")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left ${
              activeTab === "contact"
                ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-300 shadow-md"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Phone className="w-4 h-4 text-cyan-400" />
            <span>WhatsApp & Contato</span>
          </button>

          <button
            onClick={() => setActiveTab("images")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left ${
              activeTab === "images"
                ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-300 shadow-md"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <ImageIcon className="w-4 h-4 text-cyan-400" />
            <span>Imagens & Banners</span>
          </button>

          <button
            onClick={() => setActiveTab("testimonials")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left ${
              activeTab === "testimonials"
                ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-300 shadow-md"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <MessageSquareQuote className="w-4 h-4 text-cyan-400" />
            <span>Depoimentos</span>
          </button>

          <button
            onClick={() => setActiveTab("faqs")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left ${
              activeTab === "faqs"
                ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-300 shadow-md"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <HelpCircle className="w-4 h-4 text-cyan-400" />
            <span>Perguntas (FAQ)</span>
          </button>

          {/* Status badge in sidebar */}
          <div className="pt-6 hidden lg:block">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-xs text-zinc-400 space-y-2">
              <div className="flex items-center justify-between text-zinc-300 font-semibold">
                <span>Status do Site:</span>
                <span className="text-emerald-400">Ativo</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Todas as alterações feitas nesta área são gravadas em tempo real e
                aplicadas instantaneamente no site público.
              </p>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 bg-[#0E1322]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8">
          {/* TAB 1: HERO & TEXTOS */}
          {activeTab === "hero" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  Hero Section & Títulos Principais
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Altere a mensagem de boas-vindas e o impacto inicial que o cliente vê ao
                  abrir o site.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Badge de Topo (Pequena Chamada)
                  </label>
                  <input
                    type="text"
                    value={content.hero.badge}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, badge: e.target.value },
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Título (Linha 1)
                    </label>
                    <input
                      type="text"
                      value={content.hero.titleLine1}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, titleLine1: e.target.value },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cyan-300 mb-1">
                      Destaque em Gradiente Neon
                    </label>
                    <input
                      type="text"
                      value={content.hero.titleHighlight}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, titleHighlight: e.target.value },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-cyan-500/40 text-cyan-300 text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Título (Linha 2)
                    </label>
                    <input
                      type="text"
                      value={content.hero.titleLine2}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, titleLine2: e.target.value },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Subtítulo Persuasivo
                  </label>
                  <textarea
                    rows={3}
                    value={content.hero.subtitle}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, subtitle: e.target.value },
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Texto do Botão Primário (WhatsApp)
                    </label>
                    <input
                      type="text"
                      value={content.hero.ctaPrimaryText}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, ctaPrimaryText: e.target.value },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Texto do Botão Secundário (Planos)
                    </label>
                    <input
                      type="text"
                      value={content.hero.ctaSecondaryText}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, ctaSecondaryText: e.target.value },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Floating metrics */}
                <div className="pt-4 border-t border-white/10">
                  <h3 className="text-sm font-bold text-white mb-3">
                    Cards Flutuantes de Métricas (Ao Lado do Mockup)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-2">
                      <span className="text-xs text-cyan-400 font-semibold">Card 1 (Esquerda)</span>
                      <input
                        type="text"
                        placeholder="Métrica (ex: +99.8%)"
                        value={content.hero.floatingCard1Metric}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, floatingCard1Metric: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Rótulo"
                        value={content.hero.floatingCard1Label}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, floatingCard1Label: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white text-xs"
                      />
                    </div>

                    <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-2">
                      <span className="text-xs text-indigo-400 font-semibold">Card 2 (Direita)</span>
                      <input
                        type="text"
                        placeholder="Métrica (ex: 0.4s)"
                        value={content.hero.floatingCard2Metric}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, floatingCard2Metric: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Rótulo"
                        value={content.hero.floatingCard2Label}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, floatingCard2Label: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SERVIÇOS & PREÇOS */}
          {activeTab === "services" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-cyan-400" />
                  Serviços, Planos & Preços
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Configure os detalhes, prazos de entrega e itens inclusos dos 3 modelos
                  principais.
                </p>
              </div>

              <div className="space-y-8">
                {content.services.map((service, index) => (
                  <div
                    key={service.id}
                    className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <span className="text-sm font-bold text-cyan-400">
                        Modelo #{index + 1}: {service.title}
                      </span>
                      <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={service.isPopular || false}
                          onChange={(e) => {
                            const val = e.target.checked;
                            updateContent((prev) => {
                              const newServices = [...prev.services];
                              newServices[index] = { ...newServices[index], isPopular: val };
                              return { ...prev, services: newServices };
                            });
                          }}
                          className="rounded text-cyan-500 focus:ring-0"
                        />
                        <span>Destacar como Mais Popular</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-1">
                          Título do Serviço
                        </label>
                        <input
                          type="text"
                          value={service.title}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateContent((prev) => {
                              const newServices = [...prev.services];
                              newServices[index] = { ...newServices[index], title: val };
                              return { ...prev, services: newServices };
                            });
                          }}
                          className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-1">
                          Badge / Selo (opcional)
                        </label>
                        <input
                          type="text"
                          value={service.badge || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateContent((prev) => {
                              const newServices = [...prev.services];
                              newServices[index] = { ...newServices[index], badge: val };
                              return { ...prev, services: newServices };
                            });
                          }}
                          className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-1">
                          Preço Sugerido
                        </label>
                        <input
                          type="text"
                          value={service.price}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateContent((prev) => {
                              const newServices = [...prev.services];
                              newServices[index] = { ...newServices[index], price: val };
                              return { ...prev, services: newServices };
                            });
                          }}
                          className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white font-mono text-sm focus:border-cyan-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-1">
                          Condição de Pagamento
                        </label>
                        <input
                          type="text"
                          value={service.period}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateContent((prev) => {
                              const newServices = [...prev.services];
                              newServices[index] = { ...newServices[index], period: val };
                              return { ...prev, services: newServices };
                            });
                          }}
                          className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-1">
                          Prazo de Entrega
                        </label>
                        <input
                          type="text"
                          value={service.deliveryTime}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateContent((prev) => {
                              const newServices = [...prev.services];
                              newServices[index] = { ...newServices[index], deliveryTime: val };
                              return { ...prev, services: newServices };
                            });
                          }}
                          className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Descrição Comercial
                      </label>
                      <textarea
                        rows={2}
                        value={service.description}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateContent((prev) => {
                            const newServices = [...prev.services];
                            newServices[index] = { ...newServices[index], description: val };
                            return { ...prev, services: newServices };
                          });
                        }}
                        className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    {/* Features item list */}
                    <div className="space-y-2 pt-2">
                      <label className="block text-xs font-semibold text-zinc-300">
                        Itens Inclusos (um por linha):
                      </label>
                      <textarea
                        rows={4}
                        value={service.features.join("\n")}
                        onChange={(e) => {
                          const lines = e.target.value.split("\n").filter((l) => l.trim() !== "");
                          updateContent((prev) => {
                            const newServices = [...prev.services];
                            newServices[index] = { ...newServices[index], features: lines };
                            return { ...prev, services: newServices };
                          });
                        }}
                        className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: WHATSAPP & CONTATO */}
          {activeTab === "contact" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Phone className="w-5 h-5 text-emerald-400" />
                  WhatsApp & Dados de Atendimento
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Gerencie o número oficial, mensagem automática e canais de suporte da
                  StudioWeb.
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Número do WhatsApp (Apenas Números com DDI e DDD)
                    </label>
                    <input
                      type="text"
                      value={content.contact.whatsappNumber}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, whatsappNumber: e.target.value.replace(/\D/g, "") },
                        }))
                      }
                      placeholder="5583999520137"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-emerald-400 font-mono text-sm focus:border-emerald-400 focus:outline-none"
                    />
                    <span className="text-[11px] text-zinc-400 mt-1 block">
                      Ex: 5583999520137 (Brasil: 55 + DDD 83 + 999520137)
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Visualização Formatada (Como aparece no site)
                    </label>
                    <input
                      type="text"
                      value={content.contact.whatsappDisplay}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, whatsappDisplay: e.target.value },
                        }))
                      }
                      placeholder="(83) 99952-0137"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white font-mono text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Mensagem Padrão que Abre no WhatsApp
                  </label>
                  <textarea
                    rows={2}
                    value={content.contact.defaultMessage}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, defaultMessage: e.target.value },
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      E-mail Comercial
                    </label>
                    <input
                      type="email"
                      value={content.contact.email}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, email: e.target.value },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Localização / Abrangência
                    </label>
                    <input
                      type="text"
                      value={content.contact.location}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, location: e.target.value },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Horário de Atendimento
                  </label>
                  <input
                    type="text"
                    value={content.contact.workingHours}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, workingHours: e.target.value },
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: IMAGENS & BANNERS */}
          {activeTab === "images" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-cyan-400" />
                  Imagens & Banners Principais
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Insira URLs diretas de imagens em alta resolução do Unsplash ou CDN.
                </p>
              </div>

              {/* Hero Image */}
              <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
                <label className="block text-xs font-semibold text-zinc-300">
                  URL da Imagem do Hero Mockup
                </label>
                <input
                  type="text"
                  value={content.hero.heroMockupUrl}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, heroMockupUrl: e.target.value },
                    }))
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs font-mono focus:border-cyan-400 focus:outline-none"
                />

                <div className="pt-2">
                  <span className="text-xs text-zinc-400 mb-2 block">
                    Pré-visualização Instantânea:
                  </span>
                  <div className="relative w-full max-w-md h-52 rounded-xl overflow-hidden border border-white/10 bg-zinc-900">
                    <Image
                      src={content.hero.heroMockupUrl}
                      alt="Hero Preview"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Cases images */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white">Imagens dos Cases</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {content.cases.map((caseItem, idx) => (
                    <div
                      key={caseItem.id}
                      className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-2"
                    >
                      <span className="text-xs font-semibold text-zinc-300">
                        {caseItem.title}
                      </span>
                      <input
                        type="text"
                        value={caseItem.imageUrl}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateContent((prev) => {
                            const newCases = [...prev.cases];
                            newCases[idx] = { ...newCases[idx], imageUrl: val };
                            return { ...prev, cases: newCases };
                          });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white text-xs font-mono"
                      />
                      <div className="relative w-full h-24 rounded-lg overflow-hidden bg-zinc-900 border border-white/5">
                        <Image
                          src={caseItem.imageUrl}
                          alt={caseItem.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: DEPOIMENTOS */}
          {activeTab === "testimonials" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <MessageSquareQuote className="w-5 h-5 text-cyan-400" />
                    Depoimentos de Clientes
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Adicione, edite ou alterne a visibilidade dos depoimentos no site público.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const newTestimonial: TestimonialItem = {
                      id: `dep-${Date.now()}`,
                      name: "Novo Cliente",
                      role: "Diretor",
                      company: "Empresa Parceira",
                      avatar:
                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
                      rating: 5,
                      content:
                        "O novo site construído pela StudioWeb superou todas as expectativas da nossa diretoria.",
                      metricHighlight: "Resultado excelente",
                      visible: true,
                    };
                    updateContent((prev) => ({
                      ...prev,
                      testimonials: [newTestimonial, ...prev.testimonials],
                    }));
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-cyan-600 hover:bg-cyan-500 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Novo Depoimento</span>
                </button>
              </div>

              <div className="space-y-4">
                {content.testimonials.map((dep, index) => (
                  <div
                    key={dep.id}
                    className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            updateContent((prev) => {
                              const newDeps = [...prev.testimonials];
                              newDeps[index] = { ...newDeps[index], visible: !dep.visible };
                              return { ...prev, testimonials: newDeps };
                            });
                          }}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                            dep.visible
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                              : "bg-zinc-800 text-zinc-400 border border-zinc-700"
                          }`}
                        >
                          {dep.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          <span>{dep.visible ? "Visível no Site" : "Oculto"}</span>
                        </button>
                        <span className="text-xs text-zinc-400">#{index + 1}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          updateContent((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.filter((_, i) => i !== index),
                          }));
                        }}
                        className="p-1.5 text-zinc-400 hover:text-rose-400 transition-colors"
                        title="Remover depoimento"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-1">
                          Nome do Cliente
                        </label>
                        <input
                          type="text"
                          value={dep.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateContent((prev) => {
                              const newDeps = [...prev.testimonials];
                              newDeps[index] = { ...newDeps[index], name: val };
                              return { ...prev, testimonials: newDeps };
                            });
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-1">
                          Cargo & Empresa
                        </label>
                        <input
                          type="text"
                          value={`${dep.role} • ${dep.company}`}
                          onChange={(e) => {
                            const parts = e.target.value.split("•").map((p) => p.trim());
                            updateContent((prev) => {
                              const newDeps = [...prev.testimonials];
                              newDeps[index] = {
                                ...newDeps[index],
                                role: parts[0] || "",
                                company: parts[1] || "",
                              };
                              return { ...prev, testimonials: newDeps };
                            });
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-1">
                          Destaque de Resultado (Badge)
                        </label>
                        <input
                          type="text"
                          value={dep.metricHighlight || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateContent((prev) => {
                              const newDeps = [...prev.testimonials];
                              newDeps[index] = { ...newDeps[index], metricHighlight: val };
                              return { ...prev, testimonials: newDeps };
                            });
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-white text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Depoimento / Texto
                      </label>
                      <textarea
                        rows={2}
                        value={dep.content}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateContent((prev) => {
                            const newDeps = [...prev.testimonials];
                            newDeps[index] = { ...newDeps[index], content: val };
                            return { ...prev, testimonials: newDeps };
                          });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-white text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: FAQ */}
          {activeTab === "faqs" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-cyan-400" />
                    Perguntas Frequentes (FAQ)
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Edite as respostas ou adicione novas dúvidas frequentes.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const newFaq: FaqItem = {
                      id: `faq-${Date.now()}`,
                      question: "Nova pergunta frequente?",
                      answer: "Resposta explicativa para sanar a dúvida do cliente.",
                    };
                    updateContent((prev) => ({
                      ...prev,
                      faqs: [...prev.faqs, newFaq],
                    }));
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-cyan-600 hover:bg-cyan-500 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Nova Pergunta</span>
                </button>
              </div>

              <div className="space-y-4">
                {content.faqs.map((faq, index) => (
                  <div
                    key={faq.id || index}
                    className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-cyan-400">
                        Pergunta #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          updateContent((prev) => ({
                            ...prev,
                            faqs: prev.faqs.filter((_, i) => i !== index),
                          }));
                        }}
                        className="p-1 text-zinc-400 hover:text-rose-400 transition-colors"
                        title="Remover pergunta"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Pergunta:
                      </label>
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateContent((prev) => {
                            const newFaqs = [...prev.faqs];
                            newFaqs[index] = { ...newFaqs[index], question: val };
                            return { ...prev, faqs: newFaqs };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-white text-xs font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Resposta:
                      </label>
                      <textarea
                        rows={2}
                        value={faq.answer}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateContent((prev) => {
                            const newFaqs = [...prev.faqs];
                            newFaqs[index] = { ...newFaqs[index], answer: val };
                            return { ...prev, faqs: newFaqs };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-white text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Floating Save Reminder Bar (when user has modified something) */}
      {hasChanges && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0E1527] border border-cyan-500/50 rounded-2xl px-6 py-3 shadow-2xl flex items-center gap-4 animate-fade-in">
          <span className="text-xs text-cyan-300 font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            Você tem modificações não salvas!
          </span>
          <button
            onClick={handleSaveAll}
            disabled={saving}
            className="px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-md transition-all flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? "Salvando..." : "Salvar Agora"}</span>
          </button>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl shadow-2xl border text-xs sm:text-sm font-semibold flex items-center gap-2.5 backdrop-blur-xl ${
            toastMessage.type === "success"
              ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-200"
              : "bg-rose-950/90 border-rose-500/40 text-rose-200"
          }`}
        >
          {toastMessage.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          )}
          <span>{toastMessage.text}</span>
        </div>
      )}
    </div>
  );
}
