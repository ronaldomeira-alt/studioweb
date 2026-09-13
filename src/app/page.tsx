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
    <main className="min-h-screen bg-[#FAFAFB] text-zinc-900 flex flex-col selection:bg-blue-100 selection:text-blue-900">
      {/* Fixed Clean Navigation */}
      <Navbar contact={content.contact} />

      {/* Hero Section: Clean, Minimalist & Welcoming */}
      <Hero hero={content.hero} contact={content.contact} />

      {/* Metrics Bar with Animated Counters */}
      <MetricsBar metrics={content.metrics} />

      {/* 3 Clear & Transparent Service Models */}
      <ServicesSection services={content.services} contact={content.contact} />

      {/* Why Choose StudioWeb: Peace of Mind & Simplicity */}
      <TechnicalComparison features={content.technicalFeatures} />

      {/* Interactive Admin Demo: Easy as WhatsApp */}
      <AdminDemoSection demo={content.adminDemo} contact={content.contact} />

      {/* Clean Portfolio Cases */}
      <PortfolioCases cases={content.cases} />

      {/* Client Testimonials */}
      <TestimonialsSection testimonials={content.testimonials} />

      {/* Clear & Reassuring FAQ */}
      <FaqSection faqs={content.faqs} />

      {/* Warm Final Call-to-Action */}
      <CtaFinalSection contact={content.contact} />

      {/* Clean Footer */}
      <Footer contact={content.contact} />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp contact={content.contact} />
    </main>
  );
}
