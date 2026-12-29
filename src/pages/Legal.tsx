import React, { useState } from 'react';
import { ShieldAlert, FileText, Lock, Sparkles, ArrowRight } from 'lucide-react';

interface LegalProps {
  initialTab?: 'disclaimer' | 'privacy' | 'terms';
  onNavigate?: (path: string) => void;
}

export const Legal: React.FC<LegalProps> = ({ initialTab = 'disclaimer', onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'disclaimer' | 'privacy' | 'terms'>(initialTab);

  return (
    <div className="pt-24 pb-20 bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-[#071D25] text-[#F7F8F5] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#008F83]/20 border border-[#008F83]/40 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
            <ShieldAlert className="w-3.5 h-3.5" />
            Compliance & Transparency
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Medical Disclaimer & Policies
          </h1>
          <p className="text-base sm:text-lg text-[#B7E9DC]/80 leading-relaxed font-normal">
            Important information regarding patient privacy, terms of digital platform usage, and medical disclaimers.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 space-y-8">
        {/* Tab selector */}
        <div className="flex rounded-2xl bg-white p-1.5 border border-[#008F83]/15 shadow-md">
          <button
            onClick={() => setActiveTab('disclaimer')}
            className={`flex-1 py-3 rounded-xl text-xs font-heading font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'disclaimer'
                ? 'bg-[#071D25] text-white shadow-md'
                : 'text-gray-600 hover:text-[#071D25]'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-[#C8AD7F]" />
            <span>Medical Disclaimer</span>
          </button>

          <button
            onClick={() => setActiveTab('privacy')}
            className={`flex-1 py-3 rounded-xl text-xs font-heading font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'privacy'
                ? 'bg-[#071D25] text-white shadow-md'
                : 'text-gray-600 hover:text-[#071D25]'
            }`}
          >
            <Lock className="w-4 h-4 text-[#008F83]" />
            <span>Privacy Policy</span>
          </button>

          <button
            onClick={() => setActiveTab('terms')}
            className={`flex-1 py-3 rounded-xl text-xs font-heading font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'terms'
                ? 'bg-[#071D25] text-white shadow-md'
                : 'text-gray-600 hover:text-[#071D25]'
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-500" />
            <span>Terms of Service</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#008F83]/15 shadow-xl space-y-6 text-sm text-gray-700 leading-relaxed">
          {activeTab === 'disclaimer' && (
            <div className="space-y-4">
              <h3 className="text-2xl font-heading font-bold text-[#071D25]">
                Medical Information & Educational Disclaimer
              </h3>
              <p>
                The information, 3D anatomical models, interactive flow visualizers, articles, symptom tools, and videos provided on this website are designed for <strong>general educational purposes only</strong>.
              </p>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
                <p className="font-bold">
                  NO DOCTOR-PATIENT RELATIONSHIP CREATED:
                </p>
                <p>
                  Accessing or reading content on this website does not establish a formal doctor-patient relationship with Dr. Akash Gandotra or Livasa Hospital. Formal medical evaluation, diagnosis, and treatment require an in-person or direct authorized clinical consultation.
                </p>
              </div>
              <p>
                Never disregard professional medical advice or delay seeking medical treatment because of something you have read on this website. If you are experiencing a medical emergency (such as severe acute abdominal pain, massive vomiting of blood, or sudden shortness of breath), please proceed immediately to the nearest hospital emergency department.
              </p>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h3 className="text-2xl font-heading font-bold text-[#071D25]">
                Patient Privacy & Data Protection Policy
              </h3>
              <p>
                We are committed to maintaining the confidentiality and integrity of your personal and health-related information submitted through our online consultation request forms.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs">
                <li>
                  <strong>Information Collection:</strong> We collect contact details (name, phone number, email) and optional medical reason descriptions purely to facilitate OPD scheduling and hospital coordination.
                </li>
                <li>
                  <strong>Data Security:</strong> Appointment requests are held securely and transmitted only to the authorized hospital clinical desk.
                </li>
                <li>
                  <strong>No Third-Party Sharing:</strong> We do not sell, rent, or trade your personal medical inquiries to any external advertising or pharmaceutical entities.
                </li>
              </ul>

              {onNavigate && (
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-500">Looking for our comprehensive statutory privacy notice?</span>
                  <button
                    onClick={() => onNavigate('/privacy-policy')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#071D25] hover:bg-[#008F83] text-white text-xs font-semibold transition-colors"
                  >
                    <span>Read Full Privacy Policy</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h3 className="text-2xl font-heading font-bold text-[#071D25]">
                Terms & Conditions of Platform Usage
              </h3>
              <p>
                By using this web portal, you agree to comply with all applicable terms governing digital medical information access in India.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs">
                <li>
                  <strong>Intellectual Property:</strong> All original clinical text, anatomical interactive representations, 3D assets, and photographic media are protected under copyright.
                </li>
                <li>
                  <strong>Appointment Scheduling:</strong> Online consultation bookings are subject to OPD clinic availability and emergency hospital schedule adjustments.
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
