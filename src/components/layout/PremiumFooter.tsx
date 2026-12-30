import React from 'react';
import { useCMS } from '../../context/CMSContext';
import { CLINIC_LOGO_MARK, resolveSafeImageUrl } from '../../assets/media';
import { ScrollReveal } from '../common/MotionEngine';
import { Phone, Mail, MapPin, Clock, ArrowUpRight, Lock, ExternalLink } from 'lucide-react';

interface PremiumFooterProps {
  onNavigate: (path: string) => void;
  onOpenAdmin: () => void;
}

export const PremiumFooter: React.FC<PremiumFooterProps> = ({
  onNavigate,
  onOpenAdmin,
}) => {
  const { doctorProfile, siteSettings, clinicSchedule, socialLinks } = useCMS();

  const logoSrc = resolveSafeImageUrl(siteSettings?.logoUrl, CLINIC_LOGO_MARK);
  const doctorName = doctorProfile?.name || 'Dr. Akash Gandotra';
  const hospital = clinicSchedule?.hospitalName || doctorProfile?.hospital || 'Livasa Hospital';
  const address =
    clinicSchedule?.address ||
    siteSettings?.address ||
    'Sector 71, Mohali, Punjab 160071';
  const room = clinicSchedule?.opdRoom || 'OPD Block, Room No. 20';
  const phone = clinicSchedule?.phone || siteSettings?.primaryPhone || '+91 172 500 0000';
  const email = clinicSchedule?.email || siteSettings?.email || 'dr.akashgandotra@livasa.com';
  const mapsUrl =
    clinicSchedule?.googleMapsUrl ||
    siteSettings?.googleMapsUrl ||
    'https://maps.google.com/?q=Livasa+Hospital+Mohali';
  const year = new Date().getFullYear();

  const socialEntries = [
    { label: 'YouTube', url: socialLinks?.youtube },
    { label: 'Instagram', url: socialLinks?.instagram },
    { label: 'Facebook', url: socialLinks?.facebook },
    { label: 'Google', url: socialLinks?.googleBusiness },
  ].filter((entry): entry is { label: string; url: string } =>
    Boolean(entry.url && entry.url.trim())
  );

  return (
    <footer className="bg-[#071D25] text-[#F7F8F5] border-t border-[#F7F8F5]/10 pb-20 lg:pb-0">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="py-12 lg:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <ScrollReveal delay={0} y={20} className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-3 text-left group"
            >
              <img
                src={logoSrc}
                alt={doctorName}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-[#B7E9DC]/35 shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <div>
                <p className="font-heading font-bold text-[17px] tracking-[-0.025em] text-[#F7F8F5] leading-tight">
                  {doctorName}
                </p>
                <p className="text-[11.5px] text-[#B7E9DC]/85 font-medium">
                  Gastroenterology · Hepatology
                </p>
              </div>
            </button>

            <p className="text-[13.5px] leading-relaxed text-[#F7F8F5]/72 max-w-xs">
              MBBS, MD Medicine, DM Hepatology (PGIMER). Specialist consultation &amp; advanced
              endoscopy at {hospital}, Mohali.
            </p>

            {socialEntries.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
                {socialEntries.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#B7E9DC]/82 hover:text-[#F7F8F5] transition-colors"
                  >
                    {item.label}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </ScrollReveal>

          {/* Treatments */}
          <ScrollReveal delay={0.08} y={20} className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C8AD7F]">
              Specialities
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                { label: 'Liver & Hepatology', path: '/hepatology' },
                { label: 'Gastroenterology', path: '/gastroenterology' },
                { label: 'Endoscopy & Colonoscopy', path: '/endoscopy' },
                { label: 'ERCP & EUS', path: '/ercp-eus' },
                { label: 'All Conditions', path: '/conditions' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="link-underline text-[#F7F8F5]/78 hover:text-[#B7E9DC] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Quick Links */}
          <ScrollReveal delay={0.16} y={20} className="lg:col-span-2 space-y-3.5">
            <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C8AD7F]">
              Practice
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                { label: 'About Doctor', path: '/about' },
                { label: 'Health Articles', path: '/blog' },
                { label: 'Video Library', path: '/videos' },
                { label: 'FAQs', path: '/faqs' },
                { label: 'Book Visit', path: '/appointment' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="link-underline text-[#F7F8F5]/78 hover:text-[#B7E9DC] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* OPD Details */}
          <ScrollReveal delay={0.24} y={20} className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C8AD7F]">
              OPD Contact
            </h3>
            <div className="space-y-2.5 text-[13px] text-[#F7F8F5]/78">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#008F83] mt-0.5 shrink-0" />
                <p>
                  {hospital}, {room} — {address}
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-3.5 h-3.5 text-[#008F83] mt-0.5 shrink-0" />
                <p className="tabular-nums">Mon–Fri: 9 AM–5 PM · Sat: 9 AM–2 PM</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#008F83] shrink-0" />
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#B7E9DC] transition-colors tabular-nums"
                >
                  {phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#008F83] shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="hover:text-[#B7E9DC] transition-colors break-all"
                >
                  {email}
                </a>
              </div>
              <div className="pt-3 mt-3 border-t border-white/10 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B7E9DC]">
                  MEDCLIC CLINICS (Evening)
                </p>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-[#008F83] mt-0.5 shrink-0" />
                  <p>SCO 26, Phase 11, Mohali</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-3.5 h-3.5 text-[#008F83] mt-0.5 shrink-0" />
                  <p className="tabular-nums">5:30 PM – 7:30 PM · By Prior Appointment Only</p>
                </div>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#B7E9DC] hover:text-[#F7F8F5] font-semibold text-[12.5px] pt-0.5 transition-colors group"
              >
                Get Directions
                <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Compact Legal Row */}
        <div className="py-5 border-t border-[#F7F8F5]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#F7F8F5]/62">
          <p>
            © {year} {doctorName}. Educational information only; not a substitute for consultation.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="hover:text-[#F7F8F5] transition-colors"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/terms')}
              className="hover:text-[#F7F8F5] transition-colors"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/disclaimer')}
              className="hover:text-[#F7F8F5] transition-colors"
            >
              Disclaimer
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 text-[#F7F8F5]/48 hover:text-[#B7E9DC] transition-colors"
            >
              <Lock className="w-3 h-3" />
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
