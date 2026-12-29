export interface DoctorProfile {
  name: string;
  qualifications: string;
  designation: string;
  subspecialties: string[];
  hospital: string;
  location: string;
  bioSummary: string;
  fullBio: string[];
  department: string;
  languages: string[];
  photos: {
    hero: string;
    about: string;
    cta: string;
    author: string;
    mobileHero: string;
  };
}

export interface ConditionItem {
  id: string;
  title: string;
  category: 'Liver' | 'Digestive' | 'Biliary' | 'Pancreas' | 'General';
  shortDesc: string;
  fullDesc: string;
  symptoms: string[];
  evaluationApproach: string[];
  icon: string;
  featured: boolean;
  order: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  keyHighlights: string[];
  category: 'Gastroenterology' | 'Hepatology' | 'Endoscopy' | 'Specialized';
  icon: string;
  order: number;
}

export interface ProcedureItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: 'Diagnostic' | 'Therapeutic' | 'Advanced';
  preparation: string[];
  procedureSteps: string[];
  durationMinutes: string;
  anesthesiaType: string;
  order: number;
}

export interface OrganInfo {
  id: string;
  name: string;
  latinName: string;
  role: string;
  description: string;
  commonEvaluations: string[];
  careTips: string[];
  color: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Liver Health' | 'Fatty Liver' | 'Digestive Health' | 'Acidity & GERD' | 'Endoscopy' | 'Preventive';
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  coverImage: string;
  tags: string[];
  status: 'published' | 'draft' | 'scheduled';
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: 'Liver Care' | 'Digestive Health' | 'Procedures Explained' | 'Patient Guidance';
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  description: string;
  featured: boolean;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  conditionCare: string;
  review: string;
  rating: number;
  date: string;
  verified: boolean;
  featured: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Liver Care' | 'Endoscopy & Procedures' | 'Appointments';
  order: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Clinical Facility' | 'Endoscopy Suite' | 'Consultation' | 'Patient Education';
  imageUrl: string;
  caption: string;
}

export interface AppointmentRequest {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  age: string;
  reason: string;
  preferredDate: string;
  preferredTime: string;
  patientType: 'New Patient' | 'Follow-up Consultation';
  message?: string;
  createdAt: string;
  status: 'NEW' | 'CONTACTED' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  internalNotes?: string;
}

export interface ClinicSchedule {
  isOpenOverride: 'AUTO' | 'FORCE_OPEN' | 'FORCE_CLOSED';
  scheduleDays: {
    day: string;
    isOpen: boolean;
    openTime: string;
    closeTime: string;
  }[];
  hospitalName: string;
  opdRoom: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  googleMapsUrl: string;
}

export interface SectionConfig {
  id: string;
  title: string;
  enabled: boolean;
  order: number;
}

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgColor: string;
  headingFont: string;
  bodyFont: string;
  cardRadius: 'rounded-xl' | 'rounded-2xl' | 'rounded-3xl';
  buttonRadius: 'rounded-full' | 'rounded-lg' | 'rounded-xl';
  glassIntensity: 'subtle' | 'medium' | 'high';
  animationIntensity: 'low' | 'standard' | 'premium';
}

export interface SEOSettings {
  siteTitle: string;
  metaDescription: string;
  defaultOGImage: string;
  googleAnalyticsId: string;
  canonicalBaseUrl: string;
  keywords: string[];
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  youtube: string;
  googleBusiness: string;
  whatsappNumber: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  size: string;
  bytes?: number;
  mimetype?: string;
  type: 'image' | 'video';
  uploadedAt: string;
  altText: string;
}

export interface NavChildItem {
  id: string;
  label: string;
  path: string;
  enabled: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  isExternal?: boolean;
  openInNewTab?: boolean;
  enabled: boolean;
  children?: NavChildItem[];
}

export interface HeaderConfig {
  logoText: string;
  doctorName: string;
  credentials: string;
  hospitalName: string;
  logoUrl?: string;
  faviconUrl?: string;
  showSearch: boolean;
  opdButtonText: string;
  opdButtonLink: string;
  appointmentButtonText: string;
  appointmentButtonLink: string;
}

export interface FooterConfig {
  logoUrl?: string;
  shortDescription: string;
  copyrightText: string;
  disclaimerText: string;
  privacyPolicyText?: string;
  termsText?: string;
  usefulLinks: { label: string; url: string }[];
}

export interface SiteSettings {
  siteName: string;
  doctorName: string;
  hospitalName: string;
  logoUrl: string;
  faviconUrl: string;
  primaryPhone: string;
  secondaryPhone: string;
  whatsappNumber: string;
  appointmentPhone: string;
  email: string;
  address: string;
  city: string;
  opdTiming: string;
  googleMapsUrl: string;
  emergencyPhone?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Editor';
  createdAt: string;
}

export interface HeroConfig {
  eyebrow: string;
  mainHeadline: string;
  secondaryHeadline: string;
  supportingCopy: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  trustPills: string[];
  backgroundImg?: string;
}

export interface LiverConditionTreatItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  enabled: boolean;
  order: number;
  link?: string;
}

export interface LiverSymptomItem {
  id: string;
  text: string;
  detail?: string;
  enabled: boolean;
}

export interface LiverJourneyStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  enabled: boolean;
}

export interface LiverDiagnosticItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  enabled: boolean;
  clinicalSignificance?: string;
}

export interface LiverDetailedCondition {
  id: string;
  title: string;
  subtitle?: string;
  overview: string;
  riskFactors: string[];
  earlyDetection: string;
  enabled: boolean;
}

export interface LiverLifestyleTip {
  id: string;
  title: string;
  description: string;
  icon: string;
  enabled: boolean;
  impact?: string;
}

export interface LiverCareFAQItem {
  id: string;
  question: string;
  answer: string;
  enabled: boolean;
  order: number;
}

export interface LiverCareConfig {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    heroImage?: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
  };
  conditionsSection: {
    heading: string;
    subheading?: string;
    conditions: LiverConditionTreatItem[];
  };
  symptomsSection: {
    heading: string;
    description: string;
    symptoms: LiverSymptomItem[];
  };
  journeySection: {
    heading: string;
    subheading?: string;
    steps: LiverJourneyStep[];
  };
  diagnosticsSection: {
    heading: string;
    description: string;
    items: LiverDiagnosticItem[];
  };
  detailedConditionsSection: {
    heading: string;
    subheading?: string;
    conditions: LiverDetailedCondition[];
  };
  lifestyleSection: {
    heading: string;
    description: string;
    tips: LiverLifestyleTip[];
  };
  doctorSection: {
    heading: string;
    doctorName: string;
    credentials: string;
    hospital: string;
    shortCopy: string;
    imageUrl?: string;
    highlights?: string[];
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
  };
  faqsSection: {
    heading: string;
    subheading?: string;
    items: LiverCareFAQItem[];
  };
  finalCta: {
    heading: string;
    description: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
  };
}
