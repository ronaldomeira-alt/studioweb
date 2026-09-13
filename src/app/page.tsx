import { getSiteContent } from "@/lib/content";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MetricsBar } from "@/components/MetricsBar";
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
    <main className="min-h-screen bg-[#090A0F] text-zinc-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Fixed Glassmorphic Navigation */}
      <Navbar contact={content.contact} />

      {/* Hero Section with Live Product Visuals */}
      <Hero hero={content.hero} contact={content.contact} />

      {/* Social Proof & Performance Metrics Bar */}
      <MetricsBar metrics={content.metrics} />

      {/* Vitrine dos 3 Serviços Principais */}
      <ServicesSection services={content.services} contact={content.contact} />

      {/* Diferenciais Técnicos: StudioWeb vs. Construtores Tradicionais */}
      <TechnicalComparison features={content.technicalFeatures} />

      {/* Seção Interativa de Demonstração do Painel */}
      <AdminDemoSection demo={content.adminDemo} contact={content.contact} />

      {/* Cases de Sucesso & Projetos */}
      <PortfolioCases cases={content.cases} />

      {/* Depoimentos de Clientes com Avaliação 5 Estrelas */}
      <TestimonialsSection testimonials={content.testimonials} />

      {/* Perguntas Frequentes (FAQ) */}
      <FaqSection faqs={content.faqs} />

      {/* Chamada Final de Alta Conversão */}
      <CtaFinalSection contact={content.contact} />

      {/* Rodapé Completo com Link Discreto para /admin */}
      <Footer contact={content.contact} />

      {/* Botão Flutuante do WhatsApp Oficial (83) 99952-0137 */}
      <FloatingWhatsApp contact={content.contact} />
    </main>
  );
}
