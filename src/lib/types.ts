export interface ServiceItem {
  id: string;
  title: string;
  badge?: string;
  isPopular?: boolean;
  tagline: string;
  description: string;
  price: string;
  period: string;
  deliveryTime: string;
  features: string[];
  idealFor: string;
}

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  iconName: string;
}

export interface TechnicalFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tag: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  content: string;
  metricHighlight?: string;
  visible: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  result: string;
  description: string;
  imageUrl: string;
  demoUrl?: string;
}

export interface ContactInfo {
  whatsappNumber: string; // e.g. "5583999520137"
  whatsappDisplay: string; // e.g. "(83) 99952-0137"
  defaultMessage: string;
  email: string;
  location: string;
  workingHours: string;
}

export interface HeroContent {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  titleLine2: string;
  subtitle: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  heroMockupUrl: string;
  floatingCard1Metric: string;
  floatingCard1Label: string;
  floatingCard2Metric: string;
  floatingCard2Label: string;
}

export interface AdminDemoContent {
  badge: string;
  title: string;
  subtitle: string;
  features: {
    title: string;
    description: string;
    iconName: string;
  }[];
}

export interface SiteContent {
  hero: HeroContent;
  contact: ContactInfo;
  metrics: MetricItem[];
  services: ServiceItem[];
  technicalFeatures: TechnicalFeature[];
  adminDemo: AdminDemoContent;
  cases: CaseStudy[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
}
