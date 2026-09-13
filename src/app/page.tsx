import { getSiteContent } from "@/lib/content";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MetricsBar } from "@/components/MetricsBar";
import { EmotionalTransformation } from "@/components/EmotionalTransformation";
import { ServicesSection } from "@/components/ServicesSection";
import { TechnicalComparison } from "@/components/TechnicalComparison";
import { AdminDemoSection } from "@/components/AdminDemoSection";
import { PortfolioCases } from "@/components/PortfolioCases";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaFinalSection } from "@/components/CtaFinalSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const revalidate = 0; // Dynamic rendering so admin changes reflect immediately

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <main className="min-h-screen bg-[#06080E] text-zinc-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Fixed Glassmorphic Navigation */}
      <Navbar contact={content.contact} />

      {/* Hero Section with Live Product Visuals & Emotional Hooks */}
      <Hero hero={content.hero} contact={content.contact} />

      {/* Social Proof & Emotional Metrics Bar */}
      <MetricsBar metrics={content.metrics} />

      {/* The Emotional Contrast: Site Amador vs. Presença de Luxo */}
      <EmotionalTransformation contact={content.contact} />

      {/* Vitrine dos 3 Modelos de Alto Prestígio */}
      <ServicesSection services={content.services} contact={content.contact} />

      {/* Diferenciais Reais: Paz de Espírito, Autoridade e Fim da Dependência */}
      <TechnicalComparison features={content.technicalFeatures} />

      {/* Demonstração Acolhedora do Painel Próprio */}
      <AdminDemoSection demo={content.adminDemo} contact={content.contact} />

      {/* Histórias Reais de Clientes Transformados */}
      <PortfolioCases cases={content.cases} />

      {/* Depoimentos Emocionais com 5 Estrelas */}
      <TestimonialsSection testimonials={content.testimonials} />

      {/* Perguntas Frequentes & Eliminação de Medos (FAQ) */}
      <FaqSection faqs={content.faqs} />

      {/* Chamada Final Irresistível */}
      <CtaFinalSection contact={content.contact} />

      {/* Rodapé Completo */}
      <Footer contact={content.contact} />

      {/* Botão Flutuante do WhatsApp Oficial (83) 99952-0137 */}
      <FloatingWhatsApp contact={content.contact} />
    </main>
  );
}
