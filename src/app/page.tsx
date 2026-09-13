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

export const revalidate = 0; // Dynamic rendering

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <main className="min-h-screen bg-[#05070B] text-zinc-100 flex flex-col selection:bg-emerald-500/20 selection:text-emerald-300">
      {/* Navigation */}
      <Navbar contact={content.contact} />

      {/* Hero with Scroll-Driven Motion */}
      <Hero hero={content.hero} contact={content.contact} />

      {/* Sleek Animated Metrics */}
      <MetricsBar metrics={content.metrics} />

      {/* 3 Bento Service Cards */}
      <ServicesSection services={content.services} contact={content.contact} />

      {/* Bento Engineering Differences */}
      <TechnicalComparison features={content.technicalFeatures} />

      {/* Interactive Admin Demo */}
      <AdminDemoSection demo={content.adminDemo} contact={content.contact} />

      {/* Selected Cases */}
      <PortfolioCases cases={content.cases} />

      {/* Testimonials */}
      <TestimonialsSection testimonials={content.testimonials} />

      {/* FAQ */}
      <FaqSection faqs={content.faqs} />

      {/* Final Call */}
      <CtaFinalSection contact={content.contact} />

      {/* Footer */}
      <Footer contact={content.contact} />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp contact={content.contact} />
    </main>
  );
}
