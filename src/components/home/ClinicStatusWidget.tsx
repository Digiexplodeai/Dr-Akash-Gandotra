import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCMS } from '../../context/CMSContext';
import { MEDIA } from '../../assets/media';
import { SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import {
  AmbientLight,
  SplitTextReveal,
  CinematicReveal,
  MagneticCTA,
} from '../common/LuxuryMotion';
import { CustomSelect } from '../common/CustomSelect';
import {
  MapPin,
  Clock,
  Phone,
  Calendar,
  ExternalLink,
  Loader2,
  AlertCircle,
  FileText,
} from 'lucide-react';

interface ClinicStatusWidgetProps {
  onNavigate?: (path: string) => void;
}

const CONCERN_OPTIONS = [
  { value: 'Liver Health / Fatty Liver / LFT Review', label: 'Liver Health / Fatty Liver / LFT Review' },
  { value: 'Acidity / Gas / Stomach Pain', label: 'Acidity / Gas / Stomach Pain' },
  { value: 'Endoscopy / Colonoscopy Evaluation', label: 'Endoscopy / Colonoscopy Evaluation' },
  { value: 'ERCP / EUS / Gallbladder / Pancreas', label: 'ERCP / EUS / Gallbladder / Pancreas' },
  { value: 'Weight & Metabolic Consultation', label: 'Weight & Metabolic Consultation' },
];

/**
 * Phase 9 Section 09 — Premium OPD & Appointment Experience
 * Deep Emerald (#064E47) -> Midnight Navy (#071D25) split with Livasa Hospital verified
 * OPD information and a sculpted Porcelain White (#F7F8F5) appointment card connected to Firestore.
 */
export const ClinicStatusWidget: React.FC<ClinicStatusWidgetProps> = ({ onNavigate }) => {
  const { doctorProfile, siteSettings, clinicSchedule, addAppointment } = useCMS();

  const hospital = clinicSchedule?.hospitalName || doctorProfile?.hospital || 'Livasa Hospital';
  const room = clinicSchedule?.opdRoom || 'OPD Block, Room No. 20';
  const address =
    clinicSchedule?.address ||
    siteSettings?.address ||
    'Sector 71, Mohali, Punjab 160071 (Chandigarh Tricity)';
  const phone = clinicSchedule?.phone || siteSettings?.primaryPhone || '+91 172 500 0000';
  const mapsUrl =
    clinicSchedule?.googleMapsUrl ||
    siteSettings?.googleMapsUrl ||
    'https://maps.google.com/?q=Livasa+Hospital+Mohali';

  const [infoTab, setInfoTab] = useState<'opd' | 'procedures'>('opd');

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    clinic: 'Livasa Hospital' as 'Livasa Hospital' | 'MEDCLIC CLINICS',
    fullName: '',
    mobile: '',
    preferredDate: tomorrow,
    preferredTime: 'Morning (09:00 AM - 12:00 PM)',
    reason: 'Liver Health / Fatty Liver / LFT Review',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const trimmedName = formData.fullName.trim();
    const cleanedPhone = formData.mobile.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter the patient’s full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (!formData.preferredDate) {
      setErrorMsg('Please choose a preferred consultation date.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await addAppointment({
        fullName: trimmedName,
        mobile: formData.mobile.trim(),
        email: '',
        age: '35',
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        reason: formData.reason,
        patientType: 'New Patient',
        message: `Location: ${formData.clinic} | Submitted via homepage OPD booking panel.`,
      });
      setConfirmedId(id);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to submit right now. Please call the OPD desk directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="opd-booking"
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-[#064E47] via-[#062C30] to-[#071D25] grain-overlay text-[#F7F8F5] relative overflow-hidden"
    >
      <AmbientLight tone="dark" showContours={false} />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <SectionLabel tone="dark" index="07">
              OPD &amp; Appointments
            </SectionLabel>
            <SplitTextReveal
              as="h2"
              className="font-heading font-bold text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08] tracking-[-0.032em] mt-3 text-[#F7F8F5]"
            >
              Book your visit at{' '}
              <span className="font-accent-serif text-[1.08em] font-medium text-[#B7E9DC]">
                {hospital}.
              </span>
            </SplitTextReveal>
          </div>
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#B7E9DC] hover:text-[#F7F8F5] transition-colors tabular-nums self-start md:self-auto"
          >
            <Phone className="w-4 h-4 text-[#C8AD7F]" />
            {phone}
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Left: Verified Hospital OPD Card + Evening Consultation Card */}
          <CinematicReveal delay={0.08} className="lg:col-span-6 flex flex-col gap-5">
            <div className="w-full rounded-[28px] glass-dark overflow-hidden flex flex-col">
              <div className="relative h-52 sm:h-60 overflow-hidden bg-[#071D25]">
                <img
                  src={MEDIA.hospitalOpdExterior}
                  alt={`${hospital}, Sector 71, Mohali`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-86"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071D25] via-[#071D25]/32 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between gap-3">
                  <p className="font-heading font-bold text-[22px] sm:text-[24px] tracking-[-0.02em] text-[#F7F8F5]">
                    {hospital}
                  </p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1.5 text-[12px] font-bold text-[#B7E9DC] hover:text-white transition-colors"
                  >
                    Directions
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                <div className="flex items-center gap-6 border-b border-[#F7F8F5]/14">
                  {(
                    [
                      { id: 'opd', label: 'OPD Hours' },
                      { id: 'procedures', label: 'Procedures & Prep' },
                    ] as const
                  ).map((t) => {
                    const active = infoTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setInfoTab(t.id)}
                        className={`relative pb-3 text-[12.5px] font-bold transition-colors ${
                          active ? 'text-[#F7F8F5]' : 'text-[#B7E9DC]/65 hover:text-[#F7F8F5]'
                        }`}
                      >
                        {t.label}
                        {active && (
                          <motion.span
                            layoutId="p9-opd-tab"
                            transition={{ duration: 0.28, ease: LUXURY_EASE }}
                            className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-[#B7E9DC]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="min-h-[126px]">
                  <AnimatePresence mode="wait">
                    {infoTab === 'opd' ? (
                      <motion.div
                        key="opd"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.22, ease: LUXURY_EASE }}
                        className="space-y-3.5 text-[14px] text-[#F7F8F5]/82"
                      >
                        <div className="flex items-start gap-3">
                          <MapPin className="w-4 h-4 text-[#B7E9DC] mt-0.5 shrink-0" />
                          <div>
                            <p className="font-bold text-[#F7F8F5]">{room}</p>
                            <p className="text-[#B7E9DC]/82">{address}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Clock className="w-4 h-4 text-[#B7E9DC] mt-0.5 shrink-0" />
                          <div className="tabular-nums space-y-0.5">
                            <p>
                              <span className="text-[#F7F8F5] font-bold">Mon – Fri:</span> 09:00 AM – 05:00 PM
                            </p>
                            <p>
                              <span className="text-[#F7F8F5] font-bold">Saturday:</span> 09:00 AM – 02:00 PM
                            </p>
                            <p className="text-[#B7E9DC]/72">Sunday: Closed (On-call / Emergency)</p>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="procedures"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.22, ease: LUXURY_EASE }}
                        className="space-y-3 text-[14px] text-[#F7F8F5]/82"
                      >
                        <div className="flex items-start gap-3">
                          <FileText className="w-4 h-4 text-[#B7E9DC] mt-0.5 shrink-0" />
                          <p className="leading-relaxed">
                            Please bring prior blood reports (LFT, CBC, viral markers), ultrasound,
                            CT/MRI films, and current prescriptions for a focused review.
                          </p>
                        </div>
                        <p className="text-[13px] text-[#B7E9DC]/78 pl-7">
                          Endoscopy, colonoscopy, ERCP, and EUS preparation instructions are shared
                          individually following OPD evaluation.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Second Location: MEDCLIC CLINICS (Evening Consultation) */}
            <div className="w-full rounded-[28px] glass-dark overflow-hidden p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-heading font-bold text-[20px] sm:text-[22px] tracking-[-0.02em] text-[#F7F8F5]">
                  MEDCLIC CLINICS
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=MEDCLIC+CLINICS+SCO+26+Phase+11+Mohali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1.5 text-[12px] font-bold text-[#B7E9DC] hover:text-white transition-colors"
                >
                  Directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="space-y-3 text-[14px] text-[#F7F8F5]/82">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B7E9DC] mt-0.5 shrink-0" />
                  <p className="text-[#F7F8F5]">SCO 26, Phase 11, Mohali</p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B7E9DC] mt-0.5 shrink-0" />
                  <p className="tabular-nums">
                    <span className="text-[#F7F8F5] font-bold">By Prior Appointment Only:</span> 5:30 PM – 7:30 PM
                  </p>
                </div>
              </div>
            </div>
          </CinematicReveal>

          {/* Right: Crisp Porcelain White Appointment Card */}
          <CinematicReveal delay={0.14} className="lg:col-span-6 flex">
            <div className="w-full rounded-[28px] bg-[#F7F8F5] text-[#071D25] p-7 sm:p-9 shadow-[0_32px_72px_-26px_rgba(0,0,0,0.45)] flex flex-col justify-between">
              {confirmedId ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#008F83]/12 flex items-center justify-center">
                    <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7" aria-hidden="true">
                      <path
                        d="M6 14.5 L11.5 20 L22 8.5"
                        stroke="#008F83"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="check-draw-path"
                      />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-[26px] text-[#071D25] tracking-[-0.025em]">
                    Request Received
                  </h3>
                  <p className="text-[14.5px] text-[#45585F] max-w-sm leading-relaxed">
                    Thank you, <span className="font-bold text-[#071D25]">{formData.fullName}</span>.
                    Our desk will confirm your request at{' '}
                    <span className="font-bold text-[#071D25]">{formData.clinic}</span> for{' '}
                    <span className="font-bold text-[#071D25]">{formData.preferredDate}</span>.
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#008F83] tabular-nums">
                    Ref: {confirmedId.slice(0, 10)}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedId(null);
                      setFormData((f) => ({ ...f, fullName: '', mobile: '' }));
                    }}
                    className="link-underline text-[13px] font-bold text-[#071D25] hover:text-[#008F83] pt-1"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#008F83]">
                        Request Consultation
                      </p>
                      <h3 className="font-heading font-bold text-[26px] sm:text-[28px] text-[#071D25] mt-1 leading-tight tracking-[-0.025em]">
                        Schedule an Appointment
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate?.(`/appointment?clinic=${encodeURIComponent(formData.clinic)}`)
                      }
                      className="hidden sm:inline-block link-underline text-[12px] font-bold text-[#008F83] mt-1.5 whitespace-nowrap"
                    >
                      Full form →
                    </button>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Mandatory Clinic Location Selector */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#071D25]/70">
                      Consultation Location *
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['Livasa Hospital', 'MEDCLIC CLINICS'] as const).map((loc) => {
                        const selected = formData.clinic === loc;
                        return (
                          <button
                            key={loc}
                            type="button"
                            onClick={() =>
                              setFormData((f) => ({
                                ...f,
                                clinic: loc,
                                preferredTime:
                                  loc === 'MEDCLIC CLINICS'
                                    ? 'Evening (05:30 PM - 07:30 PM)'
                                    : 'Morning (09:00 AM - 12:00 PM)',
                              }))
                            }
                            className={`px-3.5 py-2.5 rounded-xl border text-[12.5px] font-bold transition-colors text-center ${
                              selected
                                ? 'bg-[#064E47] border-[#064E47] text-white'
                                : 'bg-white border-[#071D25]/15 text-[#071D25] hover:border-[#008F83]'
                            }`}
                          >
                            {loc}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[12px] text-[#008F83] font-medium">
                      {formData.clinic === 'MEDCLIC CLINICS'
                        ? 'SCO 26, Phase 11, Mohali · Evening Consultation: 5:30 PM – 7:30 PM | By Prior Appointment Only.'
                        : `${hospital}, ${room}, Sector 71, Mohali`}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="editorial-field relative pt-3">
                      <input
                        id="p9-name"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder=" "
                        className="w-full bg-transparent border-b border-[#071D25]/22 px-0 py-2.5 text-[14.5px] font-medium text-[#071D25] focus:outline-none focus:border-[#008F83]"
                      />
                      <label
                        htmlFor="p9-name"
                        className="pointer-events-none origin-left absolute left-0 top-5 text-[13px] font-medium text-[#45585F] transition-all duration-200"
                      >
                        Patient Name *
                      </label>
                    </div>
                    <div className="editorial-field relative pt-3">
                      <input
                        id="p9-phone"
                        type="tel"
                        required
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        placeholder=" "
                        className="w-full bg-transparent border-b border-[#071D25]/22 px-0 py-2.5 text-[14.5px] font-medium text-[#071D25] focus:outline-none focus:border-[#008F83] tabular-nums"
                      />
                      <label
                        htmlFor="p9-phone"
                        className="pointer-events-none origin-left absolute left-0 top-5 text-[13px] font-medium text-[#45585F] transition-all duration-200"
                      >
                        Phone / WhatsApp *
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="editorial-field relative pt-3">
                      <input
                        id="p9-date"
                        type="date"
                        required
                        min={today}
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-transparent border-b border-[#071D25]/22 px-0 py-2.5 text-[14px] font-medium text-[#071D25] focus:outline-none focus:border-[#008F83]"
                      />
                      <label
                        htmlFor="p9-date"
                        className="pointer-events-none origin-left absolute left-0 top-5 text-[13px] font-medium text-[#008F83] -translate-y-[1.2rem] scale-[0.84]"
                      >
                        Preferred Date *
                      </label>
                    </div>
                    <CustomSelect
                      id="p9-reason"
                      label="Primary Concern"
                      value={formData.reason}
                      options={CONCERN_OPTIONS}
                      onChange={(value) => setFormData({ ...formData, reason: value })}
                      variant="underline"
                    />
                  </div>

                  <MagneticCTA
                    type="submit"
                    strength={0.12}
                    disabled={submitting}
                    className="btn-slide-dark w-full rounded-full bg-[#071D25] text-[#F7F8F5] py-4 text-[13.5px] font-bold inline-flex items-center justify-center gap-2.5 disabled:opacity-60 group"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending request...
                      </>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4 text-[#B7E9DC] group-hover:text-[#F7F8F5] transition-colors" />
                        <span>Request Appointment</span>
                      </>
                    )}
                  </MagneticCTA>
                  <p className="text-[12px] text-[#45585F] text-center">
                    {formData.clinic === 'MEDCLIC CLINICS'
                      ? 'Evening appointments at MEDCLIC CLINICS are confirmed by prior appointment only (subject to admin confirmation).'
                      : 'Appointment slots are confirmed directly by the Livasa Hospital OPD desk by phone.'}
                  </p>
                </form>
              )}
            </div>
          </CinematicReveal>
        </div>
      </div>
    </section>
  );
};
