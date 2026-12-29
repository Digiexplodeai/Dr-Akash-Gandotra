import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCMS } from '../../context/CMSContext';
import { CLINIC_LOGO_MARK, resolveSafeImageUrl } from '../../assets/media';
import { LUXURY_EASE } from '../common/MotionPrimitives';
import { MagneticButton } from '../common/MotionEngine';
import {
  Search,
  Calendar,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Phone,
  MapPin,
  Lock,
} from 'lucide-react';

interface PremiumHeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  onOpenAdmin: () => void;
}

interface DropdownItem {
  label: string;
  desc: string;
  path: string;
}

const TREATMENT_ITEMS: DropdownItem[] = [
  { label: 'Gastroenterology', desc: 'GERD, gastritis, IBS & IBD care', path: '/gastroenterology' },
  { label: 'Hepatology & Liver Care', desc: 'Fatty liver, cirrhosis & hepatitis', path: '/hepatology' },
  { label: 'Diagnostic Endoscopy', desc: 'Upper GI endoscopy & colonoscopy', path: '/endoscopy' },
  { label: 'ERCP & EUS', desc: 'Biliary, pancreatic & stone therapy', path: '/ercp-eus' },
  { label: 'Conditions Treated', desc: 'Explore symptoms & GI disorders', path: '/conditions' },
  { label: 'All Clinical Services', desc: 'Complete specialist offerings', path: '/services' },
];

const INSIGHT_ITEMS: DropdownItem[] = [
  { label: 'Liver Health Hub', desc: 'Silent fatty liver & prevention', path: '/liver-health' },
  { label: 'Digestive Health', desc: 'Gut wellness & lifestyle guidance', path: '/digestive-health' },
  { label: 'Patient Education', desc: 'Procedure prep & recovery guides', path: '/patient-education' },
  { label: 'Health Articles', desc: 'Evidence-based medical blog', path: '/blog' },
  { label: 'Educational Videos', desc: 'Doctor explanations & Q&A', path: '/videos' },
  { label: 'FAQs', desc: 'Answers for visiting patients', path: '/faqs' },
];

const MOBILE_PRIMARY_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Treatments', path: '/services' },
  { label: 'Hepatology', path: '/hepatology' },
  { label: 'Endoscopy', path: '/endoscopy' },
  { label: 'Health Insights', path: '/blog' },
  { label: 'Contact & OPD', path: '/contact' },
];

export const PremiumHeader: React.FC<PremiumHeaderProps> = ({
  currentPath,
  onNavigate,
  onOpenSearch,
  onOpenAdmin,
}) => {
  const { doctorProfile, siteSettings, clinicSchedule } = useCMS();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'treatments' | 'insights' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const lastScrollY = useRef(0);

  const isDarkHeroRoute = currentPath === '/';
  const useDarkChrome = isDarkHeroRoute && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (!activeDropdown && !mobileMenuOpen && y > 420) {
        if (y > lastScrollY.current + 14) setHidden(true);
        else if (y < lastScrollY.current - 12) setHidden(false);
      } else {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeDropdown, mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setHidden(false);
  }, [currentPath]);

  const openDropdown = (key: 'treatments' | 'insights') => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    setActiveDropdown(key);
  };

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = window.setTimeout(() => setActiveDropdown(null), 160);
  };

  const isTreatmentActive = TREATMENT_ITEMS.some((item) => item.path === currentPath);
  const isInsightActive =
    INSIGHT_ITEMS.some((item) => item.path === currentPath) || currentPath.startsWith('/blog/');

  const logoSrc = resolveSafeImageUrl(siteSettings?.logoUrl, CLINIC_LOGO_MARK);
  const doctorName = doctorProfile?.name || 'Dr. Akash Gandotra';
  const phone = clinicSchedule?.phone || siteSettings?.primaryPhone || '+91 172 500 0000';

  const handleLinkClick = (path: string) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const navTextClass = (active: boolean) =>
    useDarkChrome
      ? active
        ? 'text-[#B7E9DC]'
        : 'text-[#F7F8F5]/82 hover:text-[#F7F8F5]'
      : active
      ? 'text-[#008F83]'
      : 'text-[#071D25]/78 hover:text-[#071D25]';

  return (
    <>
      <header
        id="main-medical-header"
        className={`hero-nav-enter fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          hidden ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        } ${scrolled ? 'py-2.5 px-3 sm:px-5' : 'py-3.5 sm:py-4 px-3 sm:px-6'}`}
      >
        <div
          className={`max-w-[1400px] mx-auto px-4 sm:px-5 h-14 sm:h-[62px] rounded-full flex items-center justify-between gap-2 sm:gap-4 transition-all duration-500 ${
            useDarkChrome
              ? 'bg-[#041820]/58 backdrop-blur-2xl border border-[#B7E9DC]/22 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.14)]'
              : scrolled
              ? 'bg-[#F7F8F5]/95 backdrop-blur-2xl border border-[#071D25]/12 shadow-[0_20px_52px_-24px_rgba(7,29,37,0.24)]'
              : 'bg-[#F7F8F5]/84 backdrop-blur-xl border border-[#071D25]/10'
          }`}
        >
          {/* Zone 1: Brand Lockup */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="flex items-center gap-2.5 shrink-0 min-w-0 text-left group focus:outline-none"
            aria-label={`${doctorName} — Home`}
          >
            <div
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border shrink-0 transition-transform duration-500 group-hover:scale-[1.05] ${
                useDarkChrome
                  ? 'border-[#B7E9DC]/40 bg-[#064E47]'
                  : 'border-[#071D25]/15 bg-[#071D25]'
              }`}
            >
              <img
                src={logoSrc}
                alt={doctorName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className={`font-heading font-bold text-[15px] sm:text-[16.5px] tracking-[-0.025em] whitespace-nowrap truncate max-w-[146px] sm:max-w-none transition-colors ${
                useDarkChrome ? 'text-[#F7F8F5]' : 'text-[#071D25]'
              }`}
            >
              {doctorName}
            </span>
          </button>

          {/* Zone 2: Single-line Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary navigation">
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              className={`relative px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors ${navTextClass(
                currentPath === '/'
              )}`}
            >
              Home
              {currentPath === '/' && (
                <motion.span
                  layoutId="header-active-underline"
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full ${
                    useDarkChrome ? 'bg-[#B7E9DC]' : 'bg-[#008F83]'
                  }`}
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/about')}
              className={`relative px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors ${navTextClass(
                currentPath === '/about'
              )}`}
            >
              About
              {currentPath === '/about' && (
                <motion.span
                  layoutId="header-active-underline"
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full ${
                    useDarkChrome ? 'bg-[#B7E9DC]' : 'bg-[#008F83]'
                  }`}
                />
              )}
            </button>

            {/* Treatments Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('treatments')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'treatments' ? null : 'treatments')
                }
                aria-expanded={activeDropdown === 'treatments'}
                aria-haspopup="menu"
                className={`relative px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition-colors ${navTextClass(
                  isTreatmentActive || activeDropdown === 'treatments'
                )}`}
              >
                Treatments
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    activeDropdown === 'treatments' ? 'rotate-180' : ''
                  }`}
                />
                {isTreatmentActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full ${
                      useDarkChrome ? 'bg-[#B7E9DC]' : 'bg-[#008F83]'
                    }`}
                  />
                )}
              </button>

              <AnimatePresence>
                {activeDropdown === 'treatments' && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: LUXURY_EASE }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3.5 w-[476px]"
                  >
                    <div className="rounded-[22px] bg-[#F7F8F5]/98 backdrop-blur-2xl border border-[#071D25]/10 shadow-[0_32px_72px_-22px_rgba(7,29,37,0.3)] p-2.5 grid grid-cols-2 gap-1">
                      {TREATMENT_ITEMS.map((item) => (
                        <button
                          key={item.path}
                          role="menuitem"
                          type="button"
                          onClick={() => handleLinkClick(item.path)}
                          className={`group text-left p-3.5 rounded-[14px] transition-colors ${
                            currentPath === item.path
                              ? 'bg-[#071D25] text-[#F7F8F5]'
                              : 'hover:bg-[#ECEFE9] text-[#071D25]'
                          }`}
                        >
                          <div className="text-[13px] font-bold flex items-center justify-between gap-2">
                            <span>{item.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#008F83]" />
                          </div>
                          <p
                            className={`text-[11.5px] mt-0.5 leading-snug ${
                              currentPath === item.path ? 'text-[#B7E9DC]/80' : 'text-[#45585F]'
                            }`}
                          >
                            {item.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Insights Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('insights')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'insights' ? null : 'insights')
                }
                aria-expanded={activeDropdown === 'insights'}
                aria-haspopup="menu"
                className={`relative px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition-colors ${navTextClass(
                  isInsightActive || activeDropdown === 'insights'
                )}`}
              >
                Insights
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    activeDropdown === 'insights' ? 'rotate-180' : ''
                  }`}
                />
                {isInsightActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full ${
                      useDarkChrome ? 'bg-[#B7E9DC]' : 'bg-[#008F83]'
                    }`}
                  />
                )}
              </button>

              <AnimatePresence>
                {activeDropdown === 'insights' && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: LUXURY_EASE }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3.5 w-[476px]"
                  >
                    <div className="rounded-[22px] bg-[#F7F8F5]/98 backdrop-blur-2xl border border-[#071D25]/10 shadow-[0_32px_72px_-22px_rgba(7,29,37,0.3)] p-2.5 grid grid-cols-2 gap-1">
                      {INSIGHT_ITEMS.map((item) => (
                        <button
                          key={item.path}
                          role="menuitem"
                          type="button"
                          onClick={() => handleLinkClick(item.path)}
                          className={`group text-left p-3.5 rounded-[14px] transition-colors ${
                            currentPath === item.path
                              ? 'bg-[#071D25] text-[#F7F8F5]'
                              : 'hover:bg-[#ECEFE9] text-[#071D25]'
                          }`}
                        >
                          <div className="text-[13px] font-bold flex items-center justify-between gap-2">
                            <span>{item.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#008F83]" />
                          </div>
                          <p
                            className={`text-[11.5px] mt-0.5 leading-snug ${
                              currentPath === item.path ? 'text-[#B7E9DC]/80' : 'text-[#45585F]'
                            }`}
                          >
                            {item.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className={`relative px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors ${navTextClass(
                currentPath === '/contact'
              )}`}
            >
              Contact
              {currentPath === '/contact' && (
                <motion.span
                  layoutId="header-active-underline"
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full ${
                    useDarkChrome ? 'bg-[#B7E9DC]' : 'bg-[#008F83]'
                  }`}
                />
              )}
            </button>
          </nav>

          {/* Zone 3: Primary Action */}
          <div id="header-action-cluster" className="flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search site"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                useDarkChrome
                  ? 'text-[#F7F8F5]/78 hover:text-[#F7F8F5] hover:bg-white/10'
                  : 'text-[#071D25]/72 hover:text-[#071D25] hover:bg-[#071D25]/6'
              }`}
            >
              <Search className="w-[17px] h-[17px]" />
            </button>

            <MagneticButton
              id="header-book-appointment-btn"
              strength={0.14}
              onClick={() => handleLinkClick('/appointment')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-4 sm:px-5 h-9 sm:h-10 text-[12px] font-bold tracking-[0.02em] whitespace-nowrap shrink-0 transition-all duration-300 ${
                useDarkChrome
                  ? 'bg-[#B7E9DC] text-[#071D25] hover:bg-[#F7F8F5]'
                  : 'btn-slide-dark bg-[#071D25] text-[#F7F8F5]'
              }`}
            >
              <Calendar
                className={`w-3.5 h-3.5 shrink-0 ${
                  useDarkChrome ? 'text-[#064E47]' : 'text-[#B7E9DC]'
                }`}
              />
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Consultation</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open full-screen menu"
              className={`lg:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                useDarkChrome
                  ? 'text-[#F7F8F5] hover:bg-white/10'
                  : 'text-[#071D25] hover:bg-[#071D25]/8'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Staggered Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[90] mesh-midnight grain-overlay text-[#F7F8F5] flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <div className="px-6 py-5 flex items-center justify-between border-b border-[#F7F8F5]/10 relative z-10">
              <div className="flex items-center gap-3">
                <img
                  src={logoSrc}
                  alt={doctorName}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#B7E9DC]/40"
                />
                <div>
                  <p className="font-heading font-bold text-[15px] text-[#F7F8F5]">{doctorName}</p>
                  <p className="text-[11px] text-[#B7E9DC]/85 tracking-wide">
                    Gastroenterology · Hepatology
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                autoFocus
                className="w-11 h-11 rounded-full border border-[#F7F8F5]/20 flex items-center justify-center text-[#F7F8F5] hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="px-7 py-8 flex-1 flex flex-col justify-center gap-1 relative z-10">
              {MOBILE_PRIMARY_LINKS.map((item, idx) => {
                const active = currentPath === item.path;
                return (
                  <motion.button
                    key={item.path}
                    type="button"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, delay: 0.06 + idx * 0.04, ease: LUXURY_EASE }}
                    onClick={() => handleLinkClick(item.path)}
                    className={`w-full text-left py-3 flex items-baseline justify-between border-b border-[#F7F8F5]/8 group ${
                      active ? 'text-[#B7E9DC]' : 'text-[#F7F8F5] hover:text-[#B7E9DC]'
                    }`}
                  >
                    <span className="font-heading font-semibold text-[26px] sm:text-[32px] tracking-[-0.025em] leading-tight">
                      {item.label}
                    </span>
                    <span className="text-[11px] font-bold tracking-[0.2em] text-[#C8AD7F]/80 tabular-nums">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="px-7 pb-8 pt-4 space-y-4 border-t border-[#F7F8F5]/10 relative z-10 pb-safe">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/appointment')}
                  className="flex-1 py-4 rounded-full bg-[#B7E9DC] text-[#071D25] font-bold text-[14.5px] flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Book Consultation
                </button>
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="py-4 px-6 rounded-full border border-[#F7F8F5]/22 text-[#F7F8F5] font-semibold text-[14px] flex items-center justify-center gap-2 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#B7E9DC]" />
                  {phone}
                </a>
              </div>
              <div className="flex items-center justify-between text-[12px] text-[#B7E9DC]/75">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#008F83]" />
                  Livasa Hospital, Mohali
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdmin();
                  }}
                  className="inline-flex items-center gap-1 hover:text-[#F7F8F5]"
                >
                  <Lock className="w-3 h-3" />
                  Admin
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
