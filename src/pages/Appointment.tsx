import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { AppointmentRequest } from '../types';
import { SectionLabel } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  MagneticButton,
} from '../components/common/LuxuryMotion';
import { CustomSelect } from '../components/common/CustomSelect';
import {
  Calendar,
  Phone,
  Mail,
  User,
  AlertCircle,
  Loader2,
  MapPin,
  Clock,
  ArrowRight,
} from 'lucide-react';

interface AppointmentProps {
  onNavigate: (path: string) => void;
}

const TIME_SLOT_OPTIONS = [
  { value: 'Morning (09:00 AM - 12:00 PM)', label: 'Morning (09:00 AM – 12:00 PM)' },
  { value: 'Afternoon (12:00 PM - 03:00 PM)', label: 'Afternoon (12:00 PM – 03:00 PM)' },
  { value: 'Evening (03:00 PM - 05:00 PM)', label: 'Evening (03:00 PM – 05:00 PM)' },
];

const MEDCLIC_TIME_SLOTS = [
  {
    value: 'Evening (05:30 PM - 07:30 PM)',
    label: 'Evening (05:30 PM – 07:30 PM) — By Prior Appointment',
  },
];

const REASON_OPTIONS = [
  { value: 'Liver Health / Fatty Liver / LFT Review', label: 'Liver Health / Fatty Liver / LFT Review' },
  { value: 'Severe Acidity / Reflux / GERD', label: 'Acidity / Reflux / GERD' },
  { value: 'Endoscopy / Colonoscopy Assessment', label: 'Endoscopy / Colonoscopy Assessment' },
  { value: 'Jaundice / Bile Duct / ERCP Review', label: 'Jaundice / Bile Duct / ERCP Review' },
  { value: 'Endoscopic Weight Management Consultation', label: 'Endoscopic Weight Management' },
  { value: 'IBS / Chronic Diarrhea / Constipation', label: 'IBS / Bowel Symptom Evaluation' },
  { value: 'General Second Opinion', label: 'Specialist Second Opinion' },
];

export const Appointment: React.FC<AppointmentProps> = ({ onNavigate }) => {
  const { doctorProfile, clinicSchedule, addAppointment } = useCMS();

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const initialClinic: 'Livasa Hospital' | 'MEDCLIC CLINICS' =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('clinic') === 'MEDCLIC CLINICS'
      ? 'MEDCLIC CLINICS'
      : 'Livasa Hospital';

  const [clinic, setClinic] = useState<'Livasa Hospital' | 'MEDCLIC CLINICS'>(initialClinic);
  const activeTimeSlots = clinic === 'MEDCLIC CLINICS' ? MEDCLIC_TIME_SLOTS : TIME_SLOT_OPTIONS;

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    age: '35',
    preferredDate: tomorrow,
    preferredTime:
      initialClinic === 'MEDCLIC CLINICS'
        ? MEDCLIC_TIME_SLOTS[0].value
        : TIME_SLOT_OPTIONS[0].value,
    reason: REASON_OPTIONS[0].value,
    patientType: 'New Patient' as 'New Patient' | 'Follow-up Consultation',
    message: '',
  });

  const [submittedBooking, setSubmittedBooking] = useState<AppointmentRequest | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const phone = clinicSchedule?.phone || '+91 172 500 0000';
  const hospital = clinicSchedule?.hospitalName || doctorProfile?.hospital || 'Livasa Hospital';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = formData.fullName.trim();
    const cleanedPhone = formData.mobile.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter the patient’s full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMessage('Please enter a valid phone or WhatsApp number (at least 10 digits).');
      return;
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMessage('Please enter a valid email address or leave the email field blank.');
      return;
    }
    if (!formData.preferredDate) {
      setErrorMessage('Please select your preferred consultation date.');
      return;
    }

    setIsSubmitting(true);
    try {
      const fullMessage = formData.message.trim()
        ? `Location: ${clinic} | ${formData.message.trim()}`
        : `Location: ${clinic}`;

      const confirmedId = await addAppointment({
        fullName: trimmedName,
        mobile: formData.mobile.trim(),
        email: formData.email.trim(),
        age: formData.age,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        reason: formData.reason,
        patientType: formData.patientType,
        message: fullMessage,
      });

      setSubmittedBooking({
        id: confirmedId,
        fullName: trimmedName,
        mobile: formData.mobile.trim(),
        email: formData.email.trim(),
        age: formData.age,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        reason: formData.reason,
        patientType: formData.patientType,
        message: fullMessage,
        createdAt: new Date().toISOString(),
        status: 'NEW',
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to submit your request right now. Please try again or call the OPD desk directly.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20 pb-24 bg-[#F7F8F5] text-[#071D25] min-h-screen">
      {/* Sharp Architectural Editorial Header */}
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center relative z-10 space-y-4">
          <div className="flex justify-center">
            <SectionLabel tone="dark">Specialist OPD Booking</SectionLabel>
          </div>
          <MaskedTextReveal
            as="h1"
            triggerOnScroll={false}
            className="font-heading text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.06] font-bold tracking-[-0.028em]"
          >
            Book a Consultation
          </MaskedTextReveal>
          <p className="text-[15.5px] sm:text-[17px] text-[#B7E9DC]/85 leading-relaxed max-w-2xl mx-auto">
            {doctorProfile?.name || 'Dr. Akash Gandotra'} ·{' '}
            {doctorProfile?.qualifications || 'MBBS, MD Medicine, DM Hepatology (PGIMER)'} at{' '}
            {hospital}, Mohali.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 -mt-8 relative z-20">
        {submittedBooking ? (
          <div className="bg-[#F7F8F5] p-8 sm:p-12 border border-[#071D25]/14 border-t-2 border-t-[#C8AD7F] shadow-[0_30px_70px_-34px_rgba(6,28,36,0.22)] space-y-8 text-center">
            <div className="w-14 h-14 bg-[#008F83]/12 flex items-center justify-center mx-auto">
              <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7" aria-hidden="true">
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

            <div className="space-y-2">
              <h2 className="font-heading text-[32px] text-[#071D25] font-bold tracking-[-0.028em]">
                Consultation Request Received
              </h2>
              <p className="text-[15px] text-[#3B4C51] max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#071D25]">{submittedBooking.fullName}</strong>.
                Your appointment enquiry has been saved for the OPD desk to coordinate.
              </p>
            </div>

            <div className="bg-[#ECEFE9] p-6 border border-[#071D25]/10 text-left max-w-lg mx-auto space-y-3 text-[13.5px]">
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#071D25]/10">
                <span className="text-[#45585F]">Reference</span>
                <span className="font-semibold text-[#008F83] tabular-nums">{submittedBooking.id}</span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#071D25]/10">
                <span className="text-[#45585F]">Specialist</span>
                <span className="font-semibold text-[#071D25]">{doctorProfile?.name || 'Dr. Akash Gandotra'}</span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#071D25]/10">
                <span className="text-[#45585F]">Location</span>
                <span className="font-semibold text-right">
                  {clinic === 'MEDCLIC CLINICS'
                    ? 'MEDCLIC CLINICS — SCO 26, Phase 11, Mohali'
                    : `${hospital}, Mohali`}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#071D25]/10">
                <span className="text-[#45585F]">Preferred Date</span>
                <span className="font-semibold text-right tabular-nums">{submittedBooking.preferredDate}</span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#071D25]/10">
                <span className="text-[#45585F]">Preferred Slot</span>
                <span className="font-semibold text-right">{submittedBooking.preferredTime}</span>
              </div>
              <div className="flex justify-between gap-4 py-1.5">
                <span className="text-[#45585F]">Consultation</span>
                <span className="font-semibold text-right text-[#008F83]">{submittedBooking.reason}</span>
              </div>
            </div>

            <div className="space-y-5 max-w-md mx-auto">
              <p className="p-4 bg-[#ECEFE9] text-[13px] text-[#071D25]/88 text-left leading-relaxed">
                <strong>What to bring:</strong> Recent liver function tests (LFT), ultrasound or
                endoscopy reports, and a list of current medications.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => setSubmittedBooking(null)}
                  className="btn-slide-dark px-7 py-3.5 bg-[#071D25] text-[#F7F8F5] font-semibold text-[12px] uppercase tracking-[0.14em]"
                >
                  Book Another Slot
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="px-7 py-3.5 border border-[#071D25]/20 hover:border-[#008F83] text-[#071D25] font-semibold text-[12px] uppercase tracking-[0.14em] transition-colors"
                >
                  Return Home
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sharp Editorial Form */}
            <div className="lg:col-span-8 bg-[#F7F8F5] p-7 sm:p-10 border border-[#071D25]/14 border-t-2 border-t-[#C8AD7F] shadow-[0_30px_70px_-34px_rgba(6,28,36,0.22)] space-y-7">
              <div className="border-b border-[#071D25]/12 pb-5">
                <h2 className="font-heading text-[28px] text-[#071D25] font-bold tracking-[-0.028em]">
                  Patient Details &amp; Preferred Slot
                </h2>
                <p className="text-[14px] text-[#45585F] mt-1">
                  Submit your request and our hospital desk will coordinate confirmation by phone.
                </p>
              </div>

              {/* Mandatory Consultation Location Toggle */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#071D25]/70">
                  Consultation Location *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(['Livasa Hospital', 'MEDCLIC CLINICS'] as const).map((loc) => {
                    const selected = clinic === loc;
                    return (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => {
                          setClinic(loc);
                          setFormData((f) => ({
                            ...f,
                            preferredTime:
                              loc === 'MEDCLIC CLINICS'
                                ? MEDCLIC_TIME_SLOTS[0].value
                                : TIME_SLOT_OPTIONS[0].value,
                          }));
                        }}
                        className={`px-4 py-3 rounded-xl border text-[13px] font-bold transition-colors text-center ${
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
                <p className="text-[12.5px] text-[#008F83] font-medium">
                  {clinic === 'MEDCLIC CLINICS'
                    ? 'SCO 26, Phase 11, Mohali · Evening Consultation: 5:30 PM – 7:30 PM | By Prior Appointment Only.'
                    : `${hospital}, ${clinicSchedule?.opdRoom || 'OPD Block, Room No. 20'}, Sector 71, Mohali`}
                </p>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 px-4 py-3.5 flex items-start gap-3 text-[13.5px] text-red-900"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="apt-name" className="block text-[11px] font-bold text-[#071D25] uppercase tracking-[0.16em] mb-2">
                      Patient Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#45585F]/70 absolute left-3.5 top-3.5" />
                      <input
                        id="apt-name"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Full name"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-[#071D25]/18 text-[14px] text-[#071D25] focus:outline-none focus:border-[#008F83] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="apt-phone" className="block text-[11px] font-bold text-[#071D25] uppercase tracking-[0.16em] mb-2">
                      Phone / WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#45585F]/70 absolute left-3.5 top-3.5" />
                      <input
                        id="apt-phone"
                        type="tel"
                        required
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-[#071D25]/18 text-[14px] text-[#071D25] focus:outline-none focus:border-[#008F83] tabular-nums transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="apt-email" className="block text-[11px] font-bold text-[#071D25] uppercase tracking-[0.16em] mb-2">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#45585F]/70 absolute left-3.5 top-3.5" />
                      <input
                        id="apt-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-[#071D25]/18 text-[14px] text-[#071D25] focus:outline-none focus:border-[#008F83] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="apt-date" className="block text-[11px] font-bold text-[#071D25] uppercase tracking-[0.16em] mb-2">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-[#45585F]/70 absolute left-3.5 top-3.5 pointer-events-none" />
                      <input
                        id="apt-date"
                        type="date"
                        min={today}
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-[#071D25]/18 text-[14px] text-[#071D25] focus:outline-none focus:border-[#008F83] tabular-nums transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <CustomSelect
                      id="apt-slot"
                      label="Preferred Time Slot"
                      value={formData.preferredTime}
                      options={activeTimeSlots}
                      onChange={(value) => setFormData({ ...formData, preferredTime: value })}
                      variant="boxed"
                      required
                    />
                    {clinic === 'MEDCLIC CLINICS' && (
                      <p className="text-[11.5px] text-[#008F83] font-medium mt-1">
                        Subject to admin confirmation
                      </p>
                    )}
                  </div>
                  <CustomSelect
                    id="apt-reason"
                    label="Consultation Area"
                    value={formData.reason}
                    options={REASON_OPTIONS}
                    onChange={(value) => setFormData({ ...formData, reason: value })}
                    variant="boxed"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="apt-notes" className="block text-[11px] font-bold text-[#071D25] uppercase tracking-[0.16em] mb-2">
                    Brief Symptom or Report Notes (Optional)
                  </label>
                  <textarea
                    id="apt-notes"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share ongoing medications, recent scan findings, or questions..."
                    className="w-full p-4 bg-white border border-[#071D25]/18 text-[14px] text-[#071D25] focus:outline-none focus:border-[#008F83] transition-colors"
                  />
                </div>

                <div className="pt-5 border-t border-[#071D25]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/privacy-policy')}
                    className="link-underline text-[12px] font-medium text-[#45585F] hover:text-[#071D25] text-left self-start sm:self-auto"
                  >
                    Privacy notice for enquiries
                  </button>

                  <MagneticButton
                    type="submit"
                    strength={0.14}
                    disabled={isSubmitting}
                    className="btn-slide-dark inline-flex items-center justify-center gap-2.5 bg-[#071D25] text-[#F7F8F5] px-8 py-4 text-[12.5px] font-semibold uppercase tracking-[0.14em] disabled:opacity-60 group"
                  >
                    {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Consultation Request'}</span>
                    {!isSubmitting && <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />}
                  </MagneticButton>
                </div>
              </form>
            </div>

            {/* Sidebar OPD Info */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-[#071D25] text-[#F7F8F5] p-7 border-t-2 border-t-[#C8AD7F] space-y-5">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#C8AD7F]">
                  OPD Information
                </p>
                <div className="space-y-4 text-[13.5px] text-[#B7E9DC]/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C8AD7F] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#F7F8F5]">
                        {clinic === 'MEDCLIC CLINICS' ? 'MEDCLIC CLINICS' : hospital}
                      </p>
                      <p>
                        {clinic === 'MEDCLIC CLINICS'
                          ? 'SCO 26, Phase 11, Mohali'
                          : `${clinicSchedule?.opdRoom || 'OPD Block, Room No. 20'}, Sector 71, Mohali`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 tabular-nums">
                    <Clock className="w-4 h-4 text-[#C8AD7F] mt-0.5 shrink-0" />
                    <div>
                      {clinic === 'MEDCLIC CLINICS' ? (
                        <>
                          <p>Evening: 5:30 PM – 7:30 PM</p>
                          <p>By Prior Appointment Only</p>
                        </>
                      ) : (
                        <>
                          <p>Mon – Fri: 09:00 AM – 05:00 PM</p>
                          <p>Saturday: 09:00 AM – 02:00 PM</p>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#C8AD7F] shrink-0" />
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="font-semibold text-[#F7F8F5] hover:text-[#C8AD7F] transition-colors tabular-nums"
                    >
                      {phone}
                    </a>
                  </div>
                </div>
              </div>
              <p className="text-[12.5px] text-[#45585F] px-1 leading-relaxed pl-3.5">
                For urgent symptoms such as severe abdominal pain, vomiting blood, high fever with
                jaundice, or fainting, please visit the nearest hospital emergency department.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
