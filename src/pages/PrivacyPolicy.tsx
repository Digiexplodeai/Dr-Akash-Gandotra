import React, { useState, useEffect } from 'react';
import { useCMS } from '../context/CMSContext';
import {
  ShieldCheck,
  Lock,
  FileText,
  AlertTriangle,
  HelpCircle,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Server,
  Share2,
  CheckCircle2,
  Printer,
} from 'lucide-react';

interface PrivacyPolicyProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onNavigate }) => {
  const { doctorProfile, clinicSchedule } = useCMS();
  const [activeSection, setActiveSection] = useState<string>('sec-intro');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // SEO: Update page title and meta description dynamically
  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Privacy Policy | Dr. Akash Gandotra';

    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc ? metaDesc.getAttribute('content') : '';

    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Read the Privacy Policy for Dr. Akash Gandotra’s website, including how personal information, appointment enquiries, contact details, cookies and website usage data may be collected and handled.'
      );
    }

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) {
        metaDesc.setAttribute('content', originalDesc);
      }
    };
  }, []);

  // Smooth scroll to target section with header offset
  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const sections = [
      'sec-intro',
      'sec-collection',
      'sec-usage',
      'sec-appointments',
      'sec-medical-info',
      'sec-sharing',
      'sec-third-party',
      'sec-cookies',
      'sec-security',
      'sec-retention',
      'sec-rights',
      'sec-children',
      'sec-external-links',
      'sec-educational',
      'sec-changes',
      'sec-contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tableOfContents = [
    { id: 'sec-intro', number: '01', title: 'Introduction & Scope' },
    { id: 'sec-collection', number: '02', title: 'Information We May Collect' },
    { id: 'sec-usage', number: '03', title: 'How Information May Be Used' },
    { id: 'sec-appointments', number: '04', title: 'Appointment Requests' },
    { id: 'sec-medical-info', number: '05', title: 'Medical Information' },
    { id: 'sec-sharing', number: '06', title: 'Data Sharing & Disclosure' },
    { id: 'sec-third-party', number: '07', title: 'Third-Party Services' },
    { id: 'sec-cookies', number: '08', title: 'Cookies & Local Storage' },
    { id: 'sec-security', number: '09', title: 'Data Storage and Security' },
    { id: 'sec-retention', number: '10', title: 'Data Retention' },
    { id: 'sec-rights', number: '11', title: 'User Rights & Requests' },
    { id: 'sec-children', number: '12', title: 'Minor & Children Privacy' },
    { id: 'sec-external-links', number: '13', title: 'External Links' },
    { id: 'sec-educational', number: '14', title: 'Medical / Educational Content' },
    { id: 'sec-changes', number: '15', title: 'Changes to This Policy' },
    { id: 'sec-contact', number: '16', title: 'Privacy Questions & Contact' },
  ];

  return (
    <div className="bg-[#F7F8F5] min-h-screen">
      {/* =========================================================================
          COMPACT INNER-PAGE HERO
          ========================================================================= */}
      <section
        id="privacy-hero"
        className="bg-[#071D25] text-[#F7F8F5] pt-28 pb-14 sm:pt-32 sm:pb-16 border-b border-[#008F83]/25 relative overflow-hidden"
      >
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#008F83]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-[#C8AD7F]/5 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#B7E9DC]/70 mb-4">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-[#C8AD7F] transition-colors focus:outline-none"
            >
              Home
            </button>
            <ChevronRight className="w-3 h-3 text-[#008F83]" />
            <span className="text-[#C8AD7F] font-medium">Privacy Policy</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              {/* Small Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#008F83]/20 border border-[#008F83]/40 text-[#C8AD7F] text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                <Lock className="w-3.5 h-3.5" />
                <span>LEGAL & PRIVACY</span>
              </div>

              {/* Page Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight">
                Privacy Policy
              </h1>

              {/* Supporting line */}
              <p className="text-sm sm:text-base text-[#B7E9DC]/85 leading-relaxed">
                How information submitted through this website is collected, used, protected and managed.
              </p>
            </div>

            {/* Quick meta badge & actions */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-[#B7E9DC]/80 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C8AD7F]" />
                <span>Last Updated: September 2026</span>
              </div>
              <button
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-white transition-colors"
                title="Print Policy Document"
              >
                <Printer className="w-3.5 h-3.5 text-gray-300" />
                <span>Print</span>
              </button>
            </div>
          </div>

          {/* Quick Notice Pill Row */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#B7E9DC]/75">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#008F83]" />
              <span>Practice: {doctorProfile.name} ({doctorProfile.hospital || clinicSchedule.hospitalName})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8AD7F]" />
              <span>Jurisdiction: Mohali, Punjab (Subject to Applicable Indian Law)</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          MAIN PRIVACY POLICY CONTENT
          ========================================================================= */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Mobile Expandable Table of Contents Bar */}
        <div className="lg:hidden mb-8 sticky top-[76px] z-30">
          <div className="bg-[#071D25] text-white rounded-2xl p-3.5 border border-[#008F83]/40 shadow-lg">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-full flex items-center justify-between text-xs font-semibold tracking-wide text-[#B7E9DC]"
            >
              <div className="flex items-center gap-2 truncate">
                <FileText className="w-4 h-4 text-[#C8AD7F] shrink-0" />
                <span className="truncate">
                  Table of Contents: {tableOfContents.find((t) => t.id === activeSection)?.title || 'Navigation'}
                </span>
              </div>
              <ChevronDown className={`w-4 h-4 text-[#008F83] transition-transform ${mobileMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {mobileMenuOpen && (
              <div className="mt-3 pt-3 border-t border-white/10 max-h-72 overflow-y-auto space-y-1">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center gap-2 transition-colors ${
                      activeSection === item.id
                        ? 'bg-[#008F83]/25 text-[#C8AD7F] font-semibold'
                        : 'text-white/80 hover:bg-white/5'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-white/50">{item.number}</span>
                    <span className="truncate">{item.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* =========================================================================
              DESKTOP STICKY SIDEBAR NAVIGATION
              ========================================================================= */}
          <aside className="hidden lg:block lg:col-span-4">
            <div className="sticky top-28 bg-white rounded-3xl p-6 border border-[#008F83]/15 shadow-md space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
                <FileText className="w-4 h-4 text-[#008F83]" />
                <h2 className="font-heading font-bold text-sm text-[#071D25]">Table of Contents</h2>
              </div>

              <nav className="space-y-1 max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
                {tableOfContents.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs flex items-center justify-between gap-3 transition-all duration-150 ${
                        isActive
                          ? 'bg-[#071D25] text-white font-semibold shadow-sm translate-x-1'
                          : 'text-gray-600 hover:text-[#071D25] hover:bg-[#F7F8F5]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span
                          className={`font-mono text-[10px] ${
                            isActive ? 'text-[#C8AD7F]' : 'text-gray-400'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span className="truncate">{item.title}</span>
                      </div>
                      {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#C8AD7F] shrink-0" />}
                    </button>
                  );
                })}
              </nav>

              {/* Quick Contact Card in Sidebar */}
              <div className="pt-3 border-t border-gray-100">
                <div className="p-3.5 rounded-2xl bg-[#071D25]/5 border border-[#008F83]/10 text-xs space-y-2">
                  <div className="font-semibold text-[#071D25] flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-[#008F83]" />
                    <span>Need Help with Privacy?</span>
                  </div>
                  <p className="text-gray-600 text-[11px] leading-relaxed">
                    Direct your inquiries to the official clinical desk of Dr. Akash Gandotra.
                  </p>
                  <button
                    onClick={() => scrollToSection('sec-contact')}
                    className="text-[#008F83] hover:text-[#071D25] font-semibold text-[11px] inline-flex items-center gap-1 hover:underline"
                  >
                    View Contact Channels <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* =========================================================================
              LEGAL CONTENT COLUMN (READABLE 800-1000px WIDTH)
              ========================================================================= */}
          <main className="lg:col-span-8 space-y-8">
            {/* Overview / Context Callout */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#008F83]/15 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#008F83] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Patient Trust & Digital Information Notice</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed font-normal">
                This document serves as the official digital privacy notice for the clinical practice website of{' '}
                <strong>{doctorProfile.name}</strong>, Senior Consultant in Gastroenterology and Hepatology (DM Hepatology, PGIMER)
                practicing at <strong>{clinicSchedule.hospitalName}</strong>, Mohali. It is designed to be clear, transparent,
                patient-friendly, and aligned with principles of fair digital information handling under applicable Indian law.
              </p>
            </div>

            {/* -----------------------------------------------------------------
                SECTION 1: INTRODUCTION
                ----------------------------------------------------------------- */}
            <section
              id="sec-intro"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  01
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Introduction & Scope
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  This Privacy Policy describes how personal information and technical usage data may be collected, used, stored,
                  and handled when visitors browse the website of <strong>{doctorProfile.name}</strong> (available at{' '}
                  <span className="font-mono text-xs text-[#008F83]">drakashgandotra.com</span> or affiliated clinical web domains).
                </p>
                <p>
                  We recognize that individuals seeking healthcare information, digestive evaluations, or hepatology consultations
                  place significant value on personal confidentiality. We are committed to processing any details submitted through
                  this website with professional care, ethical responsibility, and transparency.
                </p>
                <p>
                  By accessing, browsing, or submitting information through any contact or appointment request form on this website,
                  you acknowledge the practices described in this Privacy Policy. If you do not agree with any element of this notice,
                  you may freely browse the public educational materials without submitting personal contact information.
                </p>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 2: INFORMATION WE MAY COLLECT
                ----------------------------------------------------------------- */}
            <section
              id="sec-collection"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  02
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Information We May Collect
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-4">
                <p>
                  We only collect personal information that visitors choose to provide voluntarily, along with routine,
                  non-identifying technical data necessary for server delivery.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-[#F7F8F5] border border-[#008F83]/10 space-y-2">
                    <h3 className="font-heading font-bold text-xs sm:text-sm text-[#071D25] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#008F83]" />
                      Voluntary Contact Information
                    </h3>
                    <ul className="text-xs text-gray-600 space-y-1.5 list-disc pl-4">
                      <li>Full Name of the patient or enquirer</li>
                      <li>Contact telephone / mobile phone number</li>
                      <li>Email address</li>
                      <li>Age (optional, for age-bracket OPD triage)</li>
                      <li>Patient status (New Patient or Follow-up Consultation)</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F7F8F5] border border-[#008F83]/10 space-y-2">
                    <h3 className="font-heading font-bold text-xs sm:text-sm text-[#071D25] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#C8AD7F]" />
                      Enquiry & Technical Information
                    </h3>
                    <ul className="text-xs text-gray-600 space-y-1.5 list-disc pl-4">
                      <li>Preferred appointment date and convenient time window</li>
                      <li>General area of clinical inquiry (e.g. Liver Care, Endoscopy, Acidity)</li>
                      <li>Voluntary messages or questions provided in free-text boxes</li>
                      <li>Basic technical details: browser, device type, anonymized IP, timestamp</li>
                    </ul>
                  </div>
                </div>

                {/* Medical Information Caution */}
                <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 space-y-2">
                  <div className="font-bold flex items-center gap-2 text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Voluntary Health-Related Details Notice</span>
                  </div>
                  <p className="leading-relaxed">
                    If a user voluntarily includes health-related information in an enquiry or appointment request, that
                    information may be processed <strong>only for responding to that specific request</strong> and facilitating clinic
                    coordination. This website does not request, solicit, or maintain full electronic hospital health records or detailed
                    diagnostic archives through general website forms.
                  </p>
                </div>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 3: HOW INFORMATION MAY BE USED
                ----------------------------------------------------------------- */}
            <section
              id="sec-usage"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  03
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  How Information May Be Used
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  Any personal or communication information collected through this website is utilized strictly for legitimate clinical
                  coordination, administrative communication, and website security purposes:
                </p>

                <div className="space-y-2.5 pt-1">
                  {[
                    {
                      title: 'Responding to Inquiries',
                      desc: 'To answer questions submitted through contact forms and provide relevant information about outpatient consultations.',
                    },
                    {
                      title: 'Facilitating Appointment Requests',
                      desc: 'To coordinate OPD consultation slots with clinic scheduling staff and notify you of doctor availability.',
                    },
                    {
                      title: 'Pre-Consultation Clinical Instructions',
                      desc: 'To communicate standard procedural preparation requirements (e.g. fasting guidelines before an endoscopy or ultrasound) when requested.',
                    },
                    {
                      title: 'Website Security & Performance',
                      desc: 'To monitor server health, mitigate fraudulent bot submissions, secure administrative channels, and ensure stable platform delivery.',
                    },
                    {
                      title: 'Compliance with Applicable Legal Obligations',
                      desc: 'To maintain necessary administrative communication records in accordance with applicable statutory or healthcare regulations in India.',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#F7F8F5]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#008F83] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-xs sm:text-sm text-[#071D25]">{item.title}: </strong>
                        <span className="text-xs text-gray-600">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="pt-2 text-xs text-gray-500 italic">
                  Information is never utilized for unrelated commercial telemarketing, sold to third-party brokers, or exploited for
                  unsolicited third-party promotional campaigns.
                </p>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 4: APPOINTMENT REQUESTS & CLINICAL DISCLAIMER
                ----------------------------------------------------------------- */}
            <section
              id="sec-appointments"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  04
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Appointment Requests & Relationship Terms
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-4">
                <p>
                  The online appointment booking tool provided on this website is an appointment facilitation interface. It is vital
                  that patients understand the parameters of this communication:
                </p>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#071D25] text-white space-y-3">
                  <div className="flex items-center gap-2 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
                    <Calendar className="w-4 h-4" />
                    <span>No Immediate Doctor-Patient Relationship</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#B7E9DC]/90 leading-relaxed">
                    Submitting an appointment request form <strong>does NOT automatically create a formal doctor-patient relationship</strong>{' '}
                    and does not constitute a guaranteed or confirmed booking. A formal clinical relationship is established only upon
                    official registration and an in-person or authorized formal consultation.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-xs sm:text-sm text-[#071D25]">
                    Appointment Confirmation Factors:
                  </h3>
                  <ul className="text-xs sm:text-sm text-gray-600 space-y-1.5 list-disc pl-5">
                    <li>Doctor operating theater schedule, procedures, and emergency clinical obligations.</li>
                    <li>Livasa Hospital outpatient department (OPD) slot availability and hospital roster schedules.</li>
                    <li>Direct confirmation by telephone or WhatsApp by authorized hospital clinic desk coordinators.</li>
                  </ul>
                </div>

                {/* Emergency Warning */}
                <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-950 space-y-2">
                  <div className="font-bold flex items-center gap-2 text-rose-900">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>Emergency Care Warning — Do Not Use Web Forms</span>
                  </div>
                  <p className="leading-relaxed">
                    For urgent or life-threatening medical emergencies (such as acute severe abdominal pain, vomiting of blood /
                    hematemesis, black tarry stools, sudden jaundice with confusion, or severe chest pain), <strong>users should not rely
                    on website forms or email</strong>. Please contact an emergency ambulance service immediately or proceed to the 24/7
                    Emergency Care Department of <strong>Livasa Hospital, Mohali</strong> ({clinicSchedule.phone}) or your nearest
                    hospital facility.
                  </p>
                </div>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 5: MEDICAL INFORMATION & GENERAL FORMS
                ----------------------------------------------------------------- */}
            <section
              id="sec-medical-info"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  05
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Medical Information & Disclaimers
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  To protect your sensitive healthcare privacy, we adhere to the following medical communication guidelines:
                </p>

                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-[#F7F8F5] border border-[#008F83]/10 text-xs sm:text-sm space-y-1.5">
                    <strong className="text-[#071D25]">Limit Sensitive Submissions:</strong>
                    <p className="text-gray-600">
                      Users should avoid transmitting sensitive or extensive medical records, lab reports, histology documents, or
                      intimate photographic imagery through general unauthenticated website inquiry forms. Clinical records are best
                      reviewed directly during a clinical consultation.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F7F8F5] border border-[#008F83]/10 text-xs sm:text-sm space-y-1.5">
                    <strong className="text-[#071D25]">Not a Substitute for Clinical Examination:</strong>
                    <p className="text-gray-600">
                      Information provided through the website or received from staff via preliminary appointment messaging does not
                      substitute for a comprehensive in-person medical evaluation, physical examination, endoscopic visualization, or
                      laboratory assessment.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 6: DATA SHARING & DISCLOSURE
                ----------------------------------------------------------------- */}
            <section
              id="sec-sharing"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  06
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Data Sharing & Disclosure
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  We treat all submitted data with strict professional confidentiality. Personal details are <strong>never sold,
                  leased, or rented</strong> to third-party commercial marketing entities, insurance sales networks, or pharmaceutical
                  advertisers.
                </p>

                <p>Information may only be shared under the following limited, operational circumstances:</p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600 list-disc pl-5">
                  <li>
                    <strong className="text-[#071D25]">Hospital Coordination:</strong> Where an appointment request is routed through or
                    coordinated with Livasa Hospital or another authorised healthcare facility, relevant information may be shared as
                    necessary to process that request and verify clinical scheduling.
                  </li>
                  <li>
                    <strong className="text-[#071D25]">Authorised Staff:</strong> Authorised administrative assistants and appointment
                    desk coordinators assisting Dr. Akash Gandotra under duty of confidentiality.
                  </li>
                  <li>
                    <strong className="text-[#071D25]">Technical Hosting Providers:</strong> Trusted cloud hosting, web server, and
                    secure database platforms operating the infrastructure that keeps this website functional and protected.
                  </li>
                  <li>
                    <strong className="text-[#071D25]">Legal & Statutory Mandate:</strong> Where disclosure is required by applicable
                    statutory regulation, lawful judicial summons, court order, or official request from an Indian regulatory authority.
                  </li>
                </ul>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 7: THIRD-PARTY SERVICES ACTUALLY USED
                ----------------------------------------------------------------- */}
            <section
              id="sec-third-party"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  07
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Third-Party Services
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-4">
                <p>
                  In accordance with strict factual disclosure, this website integrates only specific third-party functional tools
                  necessary for clinic location, communication, and website delivery:
                </p>

                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-[#F7F8F5] border border-[#008F83]/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs sm:text-sm text-[#071D25] flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#008F83]" />
                        Google Maps Platform
                      </strong>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white text-gray-500 border border-gray-200">
                        Navigation
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Used to display the physical location of Livasa Hospital (Mohali) and provide driving directions. Clicking map links
                      interacts with Google services subject to Google’s Privacy Policy.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F7F8F5] border border-[#008F83]/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs sm:text-sm text-[#071D25] flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[#008F83]" />
                        WhatsApp Messaging Link
                      </strong>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white text-gray-500 border border-gray-200">
                        Patient Chat
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Optional voluntary direct communication links allowing patients to initiate WhatsApp conversations with the clinical
                      desk ({clinicSchedule.whatsapp}). Messages sent over WhatsApp are subject to WhatsApp's standard end-to-end
                      encryption and policies.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F7F8F5] border border-[#008F83]/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs sm:text-sm text-[#071D25] flex items-center gap-2">
                        <Server className="w-4 h-4 text-[#008F83]" />
                        Cloud Infrastructure & Firebase
                      </strong>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white text-gray-500 border border-gray-200">
                        Storage & CMS
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Used to host the web application, maintain secure administrative content configuration, and synchronize clinic
                      schedule state in encrypted cloud databases.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F7F8F5] border border-[#008F83]/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs sm:text-sm text-[#071D25] flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#008F83]" />
                        Google Fonts CDN
                      </strong>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white text-gray-500 border border-gray-200">
                        Typography
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Used to load standard typography assets (Lora and Manrope) directly from Google's content delivery network to ensure
                      clear, high-legibility clinical reading.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-500">
                  <strong>Notice of Non-Use:</strong> This website does not employ commercial advertising networks, social tracking
                  pixels (e.g. Meta Pixel), behavioural surveillance tags, or third-party data broker analytics.
                </div>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 8: COOKIES & LOCAL BROWSER STORAGE
                ----------------------------------------------------------------- */}
            <section
              id="sec-cookies"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  08
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Cookies & Local Storage
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  We believe in minimal digital footprints. This website utilizes browser storage mechanisms strictly for operational and
                  functional purposes:
                </p>

                <div className="space-y-2">
                  <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#008F83]/10 text-xs">
                    <strong className="text-[#071D25]">Essential Local Storage:</strong> Modern browsers support{' '}
                    <code className="bg-white px-1.5 py-0.5 rounded border text-[11px]">localStorage</code>, which this website uses
                    solely to retain basic user interface state, navigation history, and secure administrator login tokens.
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#008F83]/10 text-xs">
                    <strong className="text-[#071D25]">No Advertising Cookies:</strong> We do not place third-party profiling cookies,
                    retargeting beacons, or behavioral tracking files on your device.
                  </div>
                </div>

                <p className="text-xs text-gray-600">
                  You can inspect, disable, or delete cookies and local storage items at any time through your web browser's security and
                  privacy preferences. Disabling local storage will not prevent you from reading clinical articles or submitting an
                  appointment enquiry.
                </p>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 9: DATA STORAGE AND SECURITY
                ----------------------------------------------------------------- */}
            <section
              id="sec-security"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  09
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Data Storage and Security Safeguards
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  We implement reasonable technical and organizational safeguards to protect submitted personal and appointment details
                  against accidental loss, unauthorized access, alteration, and misuse.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#008F83]/10 text-xs space-y-1">
                    <strong className="text-[#071D25] flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#008F83]" /> HTTPS / TLS Encryption
                    </strong>
                    <p className="text-gray-600">
                      All web traffic between your browser and our server is encrypted using industry-standard Transport Layer Security (TLS).
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#008F83]/10 text-xs space-y-1">
                    <strong className="text-[#071D25] flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#008F83]" /> Access Controls
                    </strong>
                    <p className="text-gray-600">
                      Administrative access to appointment requests is password-protected and restricted to authorized clinical personnel.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs text-gray-600">
                  <strong className="text-gray-800">Security Disclaimer:</strong> While we maintain reasonable and proportionate security
                  safeguards consistent with standard Indian web hosting practices, no electronic transmission over the global internet
                  or cloud database can be guaranteed to be 100% immune from security breaches. We advise users to practice safe browsing
                  habits.
                </div>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 10: DATA RETENTION
                ----------------------------------------------------------------- */}
            <section
              id="sec-retention"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  10
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Data Retention
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  Information gathered through this website is retained only for as long as reasonably necessary to fulfill the primary
                  clinical and administrative purposes for which it was submitted:
                </p>

                <ul className="text-xs sm:text-sm text-gray-600 space-y-2 list-disc pl-5">
                  <li>
                    <strong>Appointment Requests:</strong> Retained for clinical scheduling, follow-up coordination, and confirmation of
                    patient arrival at Livasa Hospital.
                  </li>
                  <li>
                    <strong>General Messages:</strong> Kept until the user's inquiry has been resolved, after which it may be periodically
                    archived or purged.
                  </li>
                  <li>
                    <strong>Statutory Requirements:</strong> Medical consultation records created subsequently during in-person hospital
                    visits are maintained in accordance with institutional hospital policies and applicable medical council regulations
                    in India.
                  </li>
                </ul>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 11: USER RIGHTS & DATA REQUESTS
                ----------------------------------------------------------------- */}
            <section
              id="sec-rights"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  11
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  User Rights & Requests
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  In alignment with fundamental privacy principles under applicable Indian data protection guidelines, visitors who have
                  submitted personal information through this website have the right to request:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {[
                    { title: 'Access & Verification', desc: 'Confirm what personal details have been recorded via website forms.' },
                    { title: 'Correction & Updating', desc: 'Request correction of inaccurate or outdated contact numbers or names.' },
                    { title: 'Deletion of Inquiries', desc: 'Request deletion of general non-clinical inquiry messages where permissible.' },
                    { title: 'Consent Withdrawal', desc: 'Opt out of routine appointment reminders or non-critical administrative updates.' },
                  ].map((r, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#008F83]/10 text-xs">
                      <strong className="text-[#071D25] block mb-1">{r.title}</strong>
                      <span className="text-gray-600">{r.desc}</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-gray-600">
                  To exercise any of these rights, please reach out directly using the verified official practice contact channels
                  detailed in the contact panel below. We will review and address your request in a timely, respectful manner.
                </p>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 12: MINOR & CHILDREN'S PRIVACY
                ----------------------------------------------------------------- */}
            <section
              id="sec-children"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  12
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Minor & Children’s Privacy
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  This website is primarily intended for adults seeking healthcare information, digestive evaluations, and appointment
                  services for themselves or family members.
                </p>
                <p>
                  Where an appointment enquiry or message relates to a patient who is a minor (under 18 years of age), such submission
                  must be made by, or with the explicit knowledge and involvement of, a parent or legal guardian. We do not knowingly
                  collect personal information from unsupervised minors without parental participation.
                </p>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 13: EXTERNAL LINKS
                ----------------------------------------------------------------- */}
            <section
              id="sec-external-links"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  13
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  External Links to Third Parties
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  For patient convenience and educational enrichment, this website may include hyperlinks to external websites, such as
                  Google Maps directions, medical journal citations, or hospital institutional portals.
                </p>
                <p className="text-xs text-gray-600">
                  Please be aware that Dr. Akash Gandotra does not control and is not responsible for the privacy practices, content, or
                  data handling of independent third-party websites. When navigating to an external link, we encourage you to read the
                  privacy statements of that destination website.
                </p>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 14: MEDICAL / EDUCATIONAL CONTENT
                ----------------------------------------------------------------- */}
            <section
              id="sec-educational"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  14
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Medical & Educational Content Disclaimer
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  All informational materials presented on this website—including health articles, 3D digestive flow visuals, liver
                  disease guides (fatty liver, cirrhosis, viral hepatitis), endoscopy and ERCP/EUS descriptions, patient education
                  diagrams, and symptom education tools—are created purely for <strong>general health literacy and educational
                  purposes</strong>.
                </p>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1.5">
                  <strong className="text-emerald-900 block font-heading">Important Clinical Understanding:</strong>
                  <p className="leading-relaxed">
                    Website educational content is not a substitute for clinical diagnosis, personalized medical advice, direct physical
                    examination, or emergency intervention. Visitors must seek formal evaluation from Dr. Akash Gandotra or another
                    qualified medical practitioner for individual symptoms or health conditions.
                  </p>
                </div>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 15: CHANGES TO THIS PRIVACY POLICY
                ----------------------------------------------------------------- */}
            <section
              id="sec-changes"
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#008F83]/15 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#071D25] text-[#C8AD7F]">
                  15
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#071D25]">
                  Changes to This Privacy Policy
                </h2>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed space-y-3.5">
                <p>
                  This policy may be updated periodically to reflect improvements in website functionality, adjustments in clinical
                  practice workflows, or updates in applicable Indian legal requirements.
                </p>
                <p>
                  Any revisions will be posted directly to this page, and the date of the latest modification will be indicated below.
                  We encourage patients and visitors to review this policy periodically when utilizing online booking features.
                </p>

                <div className="pt-2 flex items-center gap-3 text-xs text-gray-500 font-mono">
                  <span className="px-3 py-1.5 rounded-lg bg-[#F7F8F5] border border-gray-200 font-semibold text-[#071D25]">
                    Policy Status: Active (Subject to Applicable Indian Law)
                  </span>
                  <span>Last Updated: September 2026</span>
                </div>
              </div>
            </section>

            {/* -----------------------------------------------------------------
                SECTION 16: CONTACT / PRIVACY ENQUIRIES PANEL
                ----------------------------------------------------------------- */}
            <section
              id="sec-contact"
              className="bg-gradient-to-br from-[#071D25] via-[#0A332B] to-[#041D17] text-white rounded-3xl p-8 sm:p-10 border border-[#008F83]/40 shadow-xl space-y-6 scroll-mt-28"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#008F83]/20 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Privacy Questions?</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
                  Contact Us Regarding Privacy
                </h2>
                <p className="text-sm text-[#B7E9DC]/85 leading-relaxed max-w-2xl">
                  If you have questions regarding this Privacy Policy or information submitted through this website, please contact
                  us using the official contact details shown on this website:
                </p>
              </div>

              {/* Dynamic Verified Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#C8AD7F] font-semibold">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>Clinical Practice Location</span>
                  </div>
                  <div className="text-xs text-white/90 space-y-0.5">
                    <strong className="block text-sm text-white">{doctorProfile.name}</strong>
                    <p className="text-white/75">{clinicSchedule.hospitalName}</p>
                    <p className="text-white/65">{clinicSchedule.opdRoom}</p>
                    <p className="text-white/65">{clinicSchedule.address}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#C8AD7F] font-semibold">
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Direct Contact Channels</span>
                  </div>
                  <div className="text-xs text-white/90 space-y-2">
                    <div>
                      <span className="text-white/60 block text-[11px]">OPD Desk & Inquiries:</span>
                      <a
                        href={`tel:${clinicSchedule.phone}`}
                        className="text-white hover:text-[#C8AD7F] font-semibold text-sm transition-colors"
                      >
                        {clinicSchedule.phone}
                      </a>
                    </div>
                    <div>
                      <span className="text-white/60 block text-[11px]">Email Inquiries:</span>
                      <a
                        href={`mailto:${clinicSchedule.email}`}
                        className="text-white hover:text-[#C8AD7F] transition-colors"
                      >
                        {clinicSchedule.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Navigation Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => onNavigate('/contact')}
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#008F83] hover:bg-[#0E776C] text-white font-heading font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>Contact Clinic Desk</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onNavigate('/appointment')}
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#C8AD7F] hover:bg-[#C4923E] text-[#071D25] font-heading font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};
