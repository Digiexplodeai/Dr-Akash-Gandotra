import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionLabel } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  CinematicReveal,
  MagneticButton,
} from '../components/common/LuxuryMotion';
import { MapPin, Phone, Mail, Clock, ExternalLink, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const { clinicSchedule } = useCMS();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', query: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25] min-h-screen">
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10 space-y-4">
          <SectionLabel tone="dark">OPD Location &amp; Contact</SectionLabel>
          <MaskedTextReveal
            as="h1"
            triggerOnScroll={false}
            className="font-heading text-[clamp(2.4rem,5vw,4.1rem)] leading-[1.05] font-bold tracking-[-0.028em]"
          >
            Visit at <span className="italic text-[#C8AD7F]">{clinicSchedule.hospitalName}, Mohali</span>
          </MaskedTextReveal>
          <p className="text-[15.5px] sm:text-[17px] text-[#B7E9DC]/85 max-w-[58ch] leading-relaxed">
            {clinicSchedule.department} · {clinicSchedule.opdRoom}, Sector 71, Mohali, Punjab 160071.
          </p>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <CinematicReveal className="lg:col-span-5 flex">
            <div className="w-full bg-[#071D25] text-[#F7F8F5] border-t-2 border-t-[#C8AD7F] p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-2">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#C8AD7F]">
                  Practice Location
                </p>
                <h2 className="font-heading text-[30px] font-bold tracking-[-0.028em] text-[#F7F8F5]">
                  {clinicSchedule.hospitalName}
                </h2>
                <p className="text-[13.5px] text-[#B7E9DC]/82">
                  {clinicSchedule.department} · {clinicSchedule.opdRoom}
                </p>
              </div>

              <div className="space-y-5 text-[14px] text-[#B7E9DC]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C8AD7F] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#F7F8F5]">Hospital Address</p>
                    <p className="mt-0.5">{clinicSchedule.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C8AD7F] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#F7F8F5]">OPD Desk</p>
                    <a
                      href={`tel:${clinicSchedule.phone.replace(/\s+/g, '')}`}
                      className="text-[#C8AD7F] hover:text-white font-semibold tabular-nums mt-0.5 inline-block"
                    >
                      {clinicSchedule.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C8AD7F] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#F7F8F5]">Email Enquiries</p>
                    <a
                      href={`mailto:${clinicSchedule.email}`}
                      className="text-[#B7E9DC] hover:text-white mt-0.5 inline-block"
                    >
                      {clinicSchedule.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 tabular-nums">
                  <Clock className="w-4 h-4 text-[#C8AD7F] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#F7F8F5]">OPD Timings</p>
                    <p className="mt-0.5">Mon – Fri: 09:00 AM – 05:00 PM</p>
                    <p>Saturday: 09:00 AM – 02:00 PM</p>
                  </div>
                </div>
              </div>

              <a
                href={clinicSchedule.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-slide-gold inline-flex items-center justify-center gap-2 bg-[#C8AD7F] text-[#071D25] font-semibold px-6 py-3.5 text-[12px] uppercase tracking-[0.14em]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Directions on Maps</span>
              </a>

              <div className="pt-6 border-t border-white/10 space-y-2.5 text-[13.5px] text-[#B7E9DC]/85">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#C8AD7F]">
                  Evening Consultation
                </p>
                <p className="font-heading text-[20px] font-bold text-[#F7F8F5]">MEDCLIC CLINICS</p>
                <p>SCO 26, Phase 11, Mohali</p>
                <p className="tabular-nums">5:30 PM – 7:30 PM · By Prior Appointment Only</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=MEDCLIC+CLINICS+SCO+26+Phase+11+Mohali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C8AD7F] hover:text-white text-[12px] font-semibold pt-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </CinematicReveal>

          <CinematicReveal delay={0.1} className="lg:col-span-7 flex">
            <div className="w-full bg-[#F7F8F5] border border-[#071D25]/14 border-t-2 border-t-[#C8AD7F] p-8 sm:p-10 shadow-[0_30px_70px_-34px_rgba(6,28,36,0.2)] space-y-6">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#008F83]">
                  Direct Enquiry
                </p>
                <h2 className="font-heading text-[30px] font-bold tracking-[-0.028em] text-[#071D25] mt-1">
                  Send a Message
                </h2>
                <p className="text-[14px] text-[#45585F] mt-1">
                  Have a question before scheduling? Write to the OPD desk.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 bg-[#ECEFE9] text-center space-y-4">
                  <div className="w-12 h-12 bg-[#008F83]/12 flex items-center justify-center mx-auto">
                    <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
                      <path
                        d="M6 14.5 L11.5 20 L22 8.5"
                        stroke="#008F83"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="check-draw-path"
                      />
                    </svg>
                  </div>
                  <h3 className="font-heading text-[26px] font-bold tracking-[-0.028em] text-[#071D25]">
                    Message Noted
                  </h3>
                  <p className="text-[14px] text-[#45585F] max-w-sm mx-auto">
                    Thank you, {form.name}. For immediate slot confirmation, please call the OPD
                    desk at {clinicSchedule.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', phone: '', query: '' });
                    }}
                    className="link-underline text-[12px] font-semibold uppercase tracking-[0.14em] text-[#008F83]"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="cnt-name" className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#071D25] mb-2">
                      Your Name *
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-4 py-3 bg-white border border-[#071D25]/18 text-[14px] text-[#071D25] focus:outline-none focus:border-[#008F83]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-phone" className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#071D25] mb-2">
                      Contact Phone / WhatsApp *
                    </label>
                    <input
                      id="cnt-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 bg-white border border-[#071D25]/18 text-[14px] text-[#071D25] focus:outline-none focus:border-[#008F83] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-query" className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#071D25] mb-2">
                      Your Question or Overview *
                    </label>
                    <textarea
                      id="cnt-query"
                      rows={4}
                      required
                      value={form.query}
                      onChange={(e) => setForm({ ...form, query: e.target.value })}
                      placeholder="Briefly describe your question or enquiry..."
                      className="w-full p-4 bg-white border border-[#071D25]/18 text-[14px] text-[#071D25] focus:outline-none focus:border-[#008F83]"
                    />
                  </div>
                  <MagneticButton
                    type="submit"
                    strength={0.14}
                    className="btn-slide-dark w-full bg-[#071D25] text-[#F7F8F5] py-4 text-[12.5px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 group"
                  >
                    <span>Send Enquiry</span>
                    <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
                  </MagneticButton>
                </form>
              )}
            </div>
          </CinematicReveal>
        </div>
      </section>
    </div>
  );
};
