import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { initialLiverCareConfig } from '../../../data/defaultData';
import {
  LiverConditionTreatItem,
  LiverSymptomItem,
  LiverJourneyStep,
  LiverDiagnosticItem,
  LiverDetailedCondition,
  LiverLifestyleTip,
  LiverCareFAQItem,
} from '../../../types';
import {
  Save,
  Sparkles,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  RotateCcw,
  ExternalLink,
  HelpCircle,
  Eye,
  CheckCircle,
} from 'lucide-react';
import { ImageUploader } from '../ImageUploader';

const AVAILABLE_ICONS = [
  'Activity',
  'ShieldCheck',
  'HeartPulse',
  'Droplets',
  'Stethoscope',
  'Scan',
  'Zap',
  'Layers',
  'FileText',
  'Apple',
  'Dumbbell',
  'Wine',
  'Pill',
  'Scale',
  'Syringe',
  'Microscope',
  'Award',
  'Sun',
  'Flame',
  'Utensils',
  'AlertTriangle',
  'Radio',
];

export const LiverCareEditor: React.FC = () => {
  const { liverCareConfig, setLiverCareConfig, saveToServer, isSaving, showToast } = useCMS();
  const [activeTab, setActiveTab] = useState<
    'hero' | 'conditions' | 'symptoms' | 'journey' | 'diagnostics' | 'detailed' | 'lifestyle' | 'doctor' | 'faqs' | 'cta'
  >('hero');

  // Guard config with defaults
  const config = liverCareConfig || initialLiverCareConfig;

  const handleSave = async () => {
    const success = await saveToServer();
    if (success) {
      showToast('Liver Care page changes published live.');
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all Liver Care page sections back to default clinical content?')) {
      setLiverCareConfig(initialLiverCareConfig);
      showToast('Reset Liver Care content to defaults.');
    }
  };

  // Safe Section Updaters
  const updateHero = (fields: Partial<typeof config.hero>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      hero: { ...(prev?.hero || initialLiverCareConfig.hero), ...fields },
    }));
  };

  const updateConditionsSection = (fields: Partial<typeof config.conditionsSection>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      conditionsSection: { ...(prev?.conditionsSection || initialLiverCareConfig.conditionsSection), ...fields },
    }));
  };

  const updateSymptomsSection = (fields: Partial<typeof config.symptomsSection>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      symptomsSection: { ...(prev?.symptomsSection || initialLiverCareConfig.symptomsSection), ...fields },
    }));
  };

  const updateJourneySection = (fields: Partial<typeof config.journeySection>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      journeySection: { ...(prev?.journeySection || initialLiverCareConfig.journeySection), ...fields },
    }));
  };

  const updateDiagnosticsSection = (fields: Partial<typeof config.diagnosticsSection>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      diagnosticsSection: { ...(prev?.diagnosticsSection || initialLiverCareConfig.diagnosticsSection), ...fields },
    }));
  };

  const updateDetailedConditionsSection = (fields: Partial<typeof config.detailedConditionsSection>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      detailedConditionsSection: { ...(prev?.detailedConditionsSection || initialLiverCareConfig.detailedConditionsSection), ...fields },
    }));
  };

  const updateLifestyleSection = (fields: Partial<typeof config.lifestyleSection>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      lifestyleSection: { ...(prev?.lifestyleSection || initialLiverCareConfig.lifestyleSection), ...fields },
    }));
  };

  const updateDoctorSection = (fields: Partial<typeof config.doctorSection>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      doctorSection: { ...(prev?.doctorSection || initialLiverCareConfig.doctorSection), ...fields },
    }));
  };

  const updateFaqsSection = (fields: Partial<typeof config.faqsSection>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      faqsSection: { ...(prev?.faqsSection || initialLiverCareConfig.faqsSection), ...fields },
    }));
  };

  const updateFinalCta = (fields: Partial<typeof config.finalCta>) => {
    setLiverCareConfig((prev) => ({
      ...prev,
      finalCta: { ...(prev?.finalCta || initialLiverCareConfig.finalCta), ...fields },
    }));
  };

  return (
    <div className="space-y-8 max-w-5xl pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10877A]/10 text-[#10877A] text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dedicated Hepatology Page Management</span>
          </div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">
            Liver Care Page CMS
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage headlines, clinical conditions, symptoms, diagnostics, journey phases, and patient guidance.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium text-xs transition-all flex items-center gap-1.5"
            title="Reset to default clinical content"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <a
            href="/hepatology"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2.5 rounded-xl border border-[#10877A]/30 text-[#10877A] hover:bg-[#10877A]/05 font-medium text-xs transition-all flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Live Page</span>
          </a>

          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-[#043A32] hover:bg-[#075548] text-white font-semibold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4 text-[#D5A34F]" />
            <span>{isSaving ? 'Publishing...' : 'Save & Publish Live'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Subtabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-gray-200 scrollbar-none">
        {[
          { id: 'hero', label: '1. Hero' },
          { id: 'conditions', label: '2. Conditions Strip' },
          { id: 'symptoms', label: '3. Symptoms & Signs' },
          { id: 'journey', label: '4. Care Journey' },
          { id: 'diagnostics', label: '5. Diagnostics' },
          { id: 'detailed', label: '6. Detailed Conditions' },
          { id: 'lifestyle', label: '7. Prevention & Lifestyle' },
          { id: 'doctor', label: '8. Doctor Section' },
          { id: 'faqs', label: '9. FAQs' },
          { id: 'cta', label: '10. Final CTA' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-[#043A32] text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* =========================================================================
          TAB 1: HERO SECTION
          ========================================================================= */}
      {activeTab === 'hero' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <h2 className="text-lg font-bold text-gray-900">Hero Section Content</h2>
            <p className="text-xs text-gray-500">
              The high-impact clinical introduction for Dr. Akash Gandotra's Hepatology care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Eyebrow Badge
              </label>
              <input
                type="text"
                value={config.hero?.eyebrow || ''}
                onChange={(e) => updateHero({ eyebrow: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-[#10877A] focus:outline-none"
                placeholder="ADVANCED LIVER CARE"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Main Headline
              </label>
              <input
                type="text"
                value={config.hero?.heading || ''}
                onChange={(e) => updateHero({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-[#10877A] focus:outline-none font-semibold"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Supporting Clinical Overview
              </label>
              <textarea
                rows={3}
                value={config.hero?.description || ''}
                onChange={(e) => updateHero({ description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-[#10877A] focus:outline-none leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Primary CTA Button Text
              </label>
              <input
                type="text"
                value={config.hero?.primaryCtaText || ''}
                onChange={(e) => updateHero({ primaryCtaText: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Primary CTA Link
              </label>
              <input
                type="text"
                value={config.hero?.primaryCtaLink || ''}
                onChange={(e) => updateHero({ primaryCtaLink: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-mono text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Secondary CTA Button Text
              </label>
              <input
                type="text"
                value={config.hero?.secondaryCtaText || ''}
                onChange={(e) => updateHero({ secondaryCtaText: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Secondary CTA Link
              </label>
              <input
                type="text"
                value={config.hero?.secondaryCtaLink || ''}
                onChange={(e) => updateHero({ secondaryCtaLink: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-mono text-xs"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Hero Anatomical Graphic / Image (Optional custom override)
              </label>
              <ImageUploader
                value={config.hero?.heroImage || ''}
                onChange={(url) => updateHero({ heroImage: url })}
              />
              <p className="text-[11px] text-gray-500 mt-1">
                If left empty, a clean SVG anatomical liver visual with live hepatic metrics is displayed.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: CONDITIONS WE TREAT STRIP
          ========================================================================= */}
      {activeTab === 'conditions' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Conditions We Treat Strip</h2>
              <p className="text-xs text-gray-500">
                Quick-scan cards displaying the main liver conditions treated by Dr. Akash Gandotra.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const currentConditions = config.conditionsSection?.conditions || [];
                const newCondition: LiverConditionTreatItem = {
                  id: `cond-${Date.now()}`,
                  name: 'New Condition',
                  description: 'Specialist clinical assessment and therapeutic staging.',
                  icon: 'Activity',
                  enabled: true,
                  order: currentConditions.length + 1,
                  link: '#detailed-conditions',
                };
                updateConditionsSection({
                  conditions: [...currentConditions, newCondition],
                });
              }}
              className="px-3.5 py-2 rounded-xl bg-[#10877A] text-white text-xs font-semibold hover:bg-[#0c6b61] transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Condition</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={config.conditionsSection?.heading || ''}
                onChange={(e) => updateConditionsSection({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Subheading
              </label>
              <input
                type="text"
                value={config.conditionsSection?.subheading || ''}
                onChange={(e) => updateConditionsSection({ subheading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
          </div>

          {/* Repeatable condition items */}
          <div className="space-y-4 pt-2">
            {(config.conditionsSection?.conditions || []).map((item, idx) => (
              <div
                key={item.id || idx}
                className="p-4 rounded-2xl border border-gray-200 bg-gray-50/70 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#043A32] text-white text-[11px] font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-gray-700">
                      {item.name || 'Untitled Condition'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => {
                        const conditions = [...(config.conditionsSection?.conditions || [])];
                        const temp = conditions[idx - 1];
                        conditions[idx - 1] = conditions[idx];
                        conditions[idx] = temp;
                        updateConditionsSection({ conditions });
                      }}
                      className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-500 disabled:opacity-30"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === (config.conditionsSection?.conditions || []).length - 1}
                      onClick={() => {
                        const conditions = [...(config.conditionsSection?.conditions || [])];
                        const temp = conditions[idx + 1];
                        conditions[idx + 1] = conditions[idx];
                        conditions[idx] = temp;
                        updateConditionsSection({ conditions });
                      }}
                      className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-500 disabled:opacity-30"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const conditions = (config.conditionsSection?.conditions || []).filter((_, i) => i !== idx);
                        updateConditionsSection({ conditions });
                      }}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 ml-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Condition Name</label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => {
                        const conditions = [...(config.conditionsSection?.conditions || [])];
                        conditions[idx] = { ...conditions[idx], name: e.target.value };
                        updateConditionsSection({ conditions });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Icon</label>
                    <select
                      value={item.icon || 'Activity'}
                      onChange={(e) => {
                        const conditions = [...(config.conditionsSection?.conditions || [])];
                        conditions[idx] = { ...conditions[idx], icon: e.target.value };
                        updateConditionsSection({ conditions });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    >
                      {AVAILABLE_ICONS.map((icon) => (
                        <option key={icon} value={icon}>
                          {icon}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Anchor / Link</label>
                    <input
                      type="text"
                      value={item.link || ''}
                      onChange={(e) => {
                        const conditions = [...(config.conditionsSection?.conditions || [])];
                        conditions[idx] = { ...conditions[idx], link: e.target.value };
                        updateConditionsSection({ conditions });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white font-mono"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Short Description</label>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => {
                        const conditions = [...(config.conditionsSection?.conditions || [])];
                        conditions[idx] = { ...conditions[idx], description: e.target.value };
                        updateConditionsSection({ conditions });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: SYMPTOMS & CLINICAL SIGNS
          ========================================================================= */}
      {activeTab === 'symptoms' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Symptoms & Clinical Warning Signs</h2>
              <p className="text-xs text-gray-500">
                Checklist of liver symptoms and anatomical visual guide.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const current = config.symptomsSection?.symptoms || [];
                const newSymptom: LiverSymptomItem = {
                  id: `sym-${Date.now()}`,
                  text: 'New Warning Sign',
                  detail: 'Clinical observation and recommended diagnostic response.',
                  enabled: true,
                };
                updateSymptomsSection({
                  symptoms: [...current, newSymptom],
                });
              }}
              className="px-3.5 py-2 rounded-xl bg-[#10877A] text-white text-xs font-semibold hover:bg-[#0c6b61] transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Symptom</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={config.symptomsSection?.heading || ''}
                onChange={(e) => updateSymptomsSection({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Clinical Overview / Note
              </label>
              <textarea
                rows={2}
                value={config.symptomsSection?.description || ''}
                onChange={(e) => updateSymptomsSection({ description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
          </div>

          {/* Repeatable symptoms */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Symptom Checklist Items:
            </h3>
            {(config.symptomsSection?.symptoms || []).map((symptom, idx) => (
              <div
                key={symptom.id || idx}
                className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 bg-gray-50/70"
              >
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={symptom.text}
                    onChange={(e) => {
                      const symptoms = [...(config.symptomsSection?.symptoms || [])];
                      symptoms[idx] = { ...symptoms[idx], text: e.target.value };
                      updateSymptomsSection({ symptoms });
                    }}
                    className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white font-medium"
                    placeholder="Symptom name"
                  />
                  <input
                    type="text"
                    value={symptom.detail || ''}
                    onChange={(e) => {
                      const symptoms = [...(config.symptomsSection?.symptoms || [])];
                      symptoms[idx] = { ...symptoms[idx], detail: e.target.value };
                      updateSymptomsSection({ symptoms });
                    }}
                    className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    placeholder="Clinical explanation"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const symptoms = (config.symptomsSection?.symptoms || []).filter((_, i) => i !== idx);
                    updateSymptomsSection({ symptoms });
                  }}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: CARE JOURNEY
          ========================================================================= */}
      {activeTab === 'journey' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Patient Care Journey (4 Phases)</h2>
              <p className="text-xs text-gray-500">
                Step-by-step clinical pathway from initial consultation to long-term monitoring.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const current = config.journeySection?.steps || [];
                const newStep: LiverJourneyStep = {
                  id: `step-${Date.now()}`,
                  stepNumber: `0${current.length + 1}`,
                  title: 'New Phase',
                  description: 'Clinical milestones, staging protocols, and patient support.',
                  enabled: true,
                };
                updateJourneySection({
                  steps: [...current, newStep],
                });
              }}
              className="px-3.5 py-2 rounded-xl bg-[#10877A] text-white text-xs font-semibold hover:bg-[#0c6b61] transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Step</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={config.journeySection?.heading || ''}
                onChange={(e) => updateJourneySection({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Subheading
              </label>
              <input
                type="text"
                value={config.journeySection?.subheading || ''}
                onChange={(e) => updateJourneySection({ subheading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
          </div>

          {/* Repeatable journey steps */}
          <div className="space-y-3 pt-2">
            {(config.journeySection?.steps || []).map((step, idx) => (
              <div
                key={step.id || idx}
                className="p-4 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#043A32] text-[#D5A34F] text-xs font-bold flex items-center justify-center">
                      {step.stepNumber || idx + 1}
                    </span>
                    <span className="text-xs font-bold text-gray-700">{step.title}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const steps = (config.journeySection?.steps || []).filter((_, i) => i !== idx);
                      updateJourneySection({ steps });
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Step Number</label>
                    <input
                      type="text"
                      value={step.stepNumber}
                      onChange={(e) => {
                        const steps = [...(config.journeySection?.steps || [])];
                        steps[idx] = { ...steps[idx], stepNumber: e.target.value };
                        updateJourneySection({ steps });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Phase Title</label>
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => {
                        const steps = [...(config.journeySection?.steps || [])];
                        steps[idx] = { ...steps[idx], title: e.target.value };
                        updateJourneySection({ steps });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white font-semibold"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={step.description}
                      onChange={(e) => {
                        const steps = [...(config.journeySection?.steps || [])];
                        steps[idx] = { ...steps[idx], description: e.target.value };
                        updateJourneySection({ steps });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 5: DIAGNOSTICS SECTION
          ========================================================================= */}
      {activeTab === 'diagnostics' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Advanced Diagnostic Technologies</h2>
              <p className="text-xs text-gray-500">
                Highlight FibroScan, advanced imaging, hepatic hemodynamics, and serology.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const current = config.diagnosticsSection?.items || [];
                const newItem: LiverDiagnosticItem = {
                  id: `diag-${Date.now()}`,
                  title: 'New Diagnostic Tech',
                  description: 'Detailed protocol, advantages, and non-invasive precision.',
                  icon: 'Scan',
                  enabled: true,
                  clinicalSignificance: 'Accurate clinical staging without biopsy',
                };
                updateDiagnosticsSection({
                  items: [...current, newItem],
                });
              }}
              className="px-3.5 py-2 rounded-xl bg-[#10877A] text-white text-xs font-semibold hover:bg-[#0c6b61] transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Diagnostic Tech</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={config.diagnosticsSection?.heading || ''}
                onChange={(e) => updateDiagnosticsSection({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Description
              </label>
              <textarea
                rows={2}
                value={config.diagnosticsSection?.description || ''}
                onChange={(e) => updateDiagnosticsSection({ description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
          </div>

          {/* Diagnostic items */}
          <div className="space-y-4 pt-2">
            {(config.diagnosticsSection?.items || []).map((item, idx) => (
              <div
                key={item.id || idx}
                className="p-4 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-700">{item.title}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const items = (config.diagnosticsSection?.items || []).filter((_, i) => i !== idx);
                      updateDiagnosticsSection({ items });
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Diagnostic Title</label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const items = [...(config.diagnosticsSection?.items || [])];
                        items[idx] = { ...items[idx], title: e.target.value };
                        updateDiagnosticsSection({ items });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Icon</label>
                    <select
                      value={item.icon}
                      onChange={(e) => {
                        const items = [...(config.diagnosticsSection?.items || [])];
                        items[idx] = { ...items[idx], icon: e.target.value };
                        updateDiagnosticsSection({ items });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    >
                      {AVAILABLE_ICONS.map((icon) => (
                        <option key={icon} value={icon}>
                          {icon}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Clinical Significance Tag</label>
                    <input
                      type="text"
                      value={item.clinicalSignificance || ''}
                      onChange={(e) => {
                        const items = [...(config.diagnosticsSection?.items || [])];
                        items[idx] = { ...items[idx], clinicalSignificance: e.target.value };
                        updateDiagnosticsSection({ items });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white text-emerald-700"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const items = [...(config.diagnosticsSection?.items || [])];
                        items[idx] = { ...items[idx], description: e.target.value };
                        updateDiagnosticsSection({ items });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 6: DETAILED CONDITIONS GUIDE
          ========================================================================= */}
      {activeTab === 'detailed' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Detailed Conditions Guide</h2>
              <p className="text-xs text-gray-500">
                In-depth educational condition modules (Fatty Liver, Cirrhosis, Hepatitis, Jaundice).
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const current = config.detailedConditionsSection?.conditions || [];
                const newCondition: LiverDetailedCondition = {
                  id: `det-${Date.now()}`,
                  title: 'New Clinical Condition',
                  subtitle: 'Specialist Protocol',
                  overview: 'Comprehensive condition etiology, diagnostic markers, and contemporary therapy.',
                  riskFactors: ['Metabolic syndrome', 'Genetic predisposition'],
                  earlyDetection: 'Early identification halts fibrotic transition and preserves functional hepatocyte reserve.',
                  enabled: true,
                };
                updateDetailedConditionsSection({
                  conditions: [...current, newCondition],
                });
              }}
              className="px-3.5 py-2 rounded-xl bg-[#10877A] text-white text-xs font-semibold hover:bg-[#0c6b61] transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Condition Module</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={config.detailedConditionsSection?.heading || ''}
                onChange={(e) => updateDetailedConditionsSection({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Subheading
              </label>
              <input
                type="text"
                value={config.detailedConditionsSection?.subheading || ''}
                onChange={(e) => updateDetailedConditionsSection({ subheading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
          </div>

          <div className="space-y-6 pt-2">
            {(config.detailedConditionsSection?.conditions || []).map((cond, idx) => (
              <div
                key={cond.id || idx}
                className="p-5 rounded-2xl border border-gray-200 bg-gray-50/70 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#043A32]">
                    #{idx + 1} {cond.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const conditions = (config.detailedConditionsSection?.conditions || []).filter((_, i) => i !== idx);
                      updateDetailedConditionsSection({ conditions });
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Title</label>
                    <input
                      type="text"
                      value={cond.title}
                      onChange={(e) => {
                        const conditions = [...(config.detailedConditionsSection?.conditions || [])];
                        conditions[idx] = { ...conditions[idx], title: e.target.value };
                        updateDetailedConditionsSection({ conditions });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Subtitle / Clinical Tag</label>
                    <input
                      type="text"
                      value={cond.subtitle || ''}
                      onChange={(e) => {
                        const conditions = [...(config.detailedConditionsSection?.conditions || [])];
                        conditions[idx] = { ...conditions[idx], subtitle: e.target.value };
                        updateDetailedConditionsSection({ conditions });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Clinical Overview</label>
                    <textarea
                      rows={2}
                      value={cond.overview}
                      onChange={(e) => {
                        const conditions = [...(config.detailedConditionsSection?.conditions || [])];
                        conditions[idx] = { ...conditions[idx], overview: e.target.value };
                        updateDetailedConditionsSection({ conditions });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">
                      Risk Factors (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={(cond.riskFactors || []).join(', ')}
                      onChange={(e) => {
                        const conditions = [...(config.detailedConditionsSection?.conditions || [])];
                        const riskFactors = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                        conditions[idx] = { ...conditions[idx], riskFactors };
                        updateDetailedConditionsSection({ conditions });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                      placeholder="e.g. Obesity, Diabetes, Viral hepatitis"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">
                      Why Early Detection Matters
                    </label>
                    <textarea
                      rows={2}
                      value={cond.earlyDetection}
                      onChange={(e) => {
                        const conditions = [...(config.detailedConditionsSection?.conditions || [])];
                        conditions[idx] = { ...conditions[idx], earlyDetection: e.target.value };
                        updateDetailedConditionsSection({ conditions });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 7: PREVENTION & LIFESTYLE TIPS
          ========================================================================= */}
      {activeTab === 'lifestyle' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Prevention & Daily Lifestyle Tips</h2>
              <p className="text-xs text-gray-500">
                Actionable hepatoprotective guidance for patient education.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const current = config.lifestyleSection?.tips || [];
                const newTip: LiverLifestyleTip = {
                  id: `tip-${Date.now()}`,
                  title: 'New Lifestyle Practice',
                  description: 'Practical dietary or habit recommendation to support liver regeneration.',
                  icon: 'Apple',
                  enabled: true,
                  impact: 'Hepatic Protection & Restoration',
                };
                updateLifestyleSection({
                  tips: [...current, newTip],
                });
              }}
              className="px-3.5 py-2 rounded-xl bg-[#10877A] text-white text-xs font-semibold hover:bg-[#0c6b61] transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Tip</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={config.lifestyleSection?.heading || ''}
                onChange={(e) => updateLifestyleSection({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Description
              </label>
              <textarea
                rows={2}
                value={config.lifestyleSection?.description || ''}
                onChange={(e) => updateLifestyleSection({ description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {(config.lifestyleSection?.tips || []).map((tip, idx) => (
              <div
                key={tip.id || idx}
                className="p-4 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-700">{tip.title}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const tips = (config.lifestyleSection?.tips || []).filter((_, i) => i !== idx);
                      updateLifestyleSection({ tips });
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Tip Title</label>
                    <input
                      type="text"
                      value={tip.title}
                      onChange={(e) => {
                        const tips = [...(config.lifestyleSection?.tips || [])];
                        tips[idx] = { ...tips[idx], title: e.target.value };
                        updateLifestyleSection({ tips });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Icon</label>
                    <select
                      value={tip.icon}
                      onChange={(e) => {
                        const tips = [...(config.lifestyleSection?.tips || [])];
                        tips[idx] = { ...tips[idx], icon: e.target.value };
                        updateLifestyleSection({ tips });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    >
                      {AVAILABLE_ICONS.map((icon) => (
                        <option key={icon} value={icon}>
                          {icon}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Clinical Impact Tag</label>
                    <input
                      type="text"
                      value={tip.impact || ''}
                      onChange={(e) => {
                        const tips = [...(config.lifestyleSection?.tips || [])];
                        tips[idx] = { ...tips[idx], impact: e.target.value };
                        updateLifestyleSection({ tips });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white text-[#10877A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={tip.description}
                      onChange={(e) => {
                        const tips = [...(config.lifestyleSection?.tips || [])];
                        tips[idx] = { ...tips[idx], description: e.target.value };
                        updateLifestyleSection({ tips });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 8: DOCTOR EXPERTISE SECTION
          ========================================================================= */}
      {activeTab === 'doctor' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <h2 className="text-lg font-bold text-gray-900">Doctor Profile Spotlight Section</h2>
            <p className="text-xs text-gray-500">
              Highlight Dr. Akash Gandotra's DM Hepatology PGIMER credentials and Livasa Hospital consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Heading / Badge
              </label>
              <input
                type="text"
                value={config.doctorSection?.heading || ''}
                onChange={(e) => updateDoctorSection({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Doctor Name
              </label>
              <input
                type="text"
                value={config.doctorSection?.doctorName || ''}
                onChange={(e) => updateDoctorSection({ doctorName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Credentials & Super-specialization
              </label>
              <input
                type="text"
                value={config.doctorSection?.credentials || ''}
                onChange={(e) => updateDoctorSection({ credentials: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Hospital Affiliation
              </label>
              <input
                type="text"
                value={config.doctorSection?.hospital || ''}
                onChange={(e) => updateDoctorSection({ hospital: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Clinical Overview Copy
              </label>
              <textarea
                rows={3}
                value={config.doctorSection?.shortCopy || ''}
                onChange={(e) => updateDoctorSection({ shortCopy: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Doctor Photo
              </label>
              <ImageUploader
                value={config.doctorSection?.imageUrl || ''}
                onChange={(url) => updateDoctorSection({ imageUrl: url })}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Clinical Highlights (comma-separated)
              </label>
              <input
                type="text"
                value={(config.doctorSection?.highlights || []).join(', ')}
                onChange={(e) => {
                  const highlights = e.target.value.split(',').map((h) => h.trim()).filter(Boolean);
                  updateDoctorSection({ highlights });
                }}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
                placeholder="e.g. DM Hepatology from PGIMER, Non-invasive FibroScan Staging, Cirrhosis Care"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Primary CTA Text
              </label>
              <input
                type="text"
                value={config.doctorSection?.primaryCtaText || ''}
                onChange={(e) => updateDoctorSection({ primaryCtaText: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Primary CTA Link
              </label>
              <input
                type="text"
                value={config.doctorSection?.primaryCtaLink || ''}
                onChange={(e) => updateDoctorSection({ primaryCtaLink: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-mono text-xs"
              />
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 9: FAQS
          ========================================================================= */}
      {activeTab === 'faqs' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Frequently Asked Questions</h2>
              <p className="text-xs text-gray-500">
                Patient education questions and specialist answers.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const current = config.faqsSection?.items || [];
                const newFaq: LiverCareFAQItem = {
                  id: `faq-${Date.now()}`,
                  question: 'New Question About Liver Care?',
                  answer: 'Clear, reassuring, and evidence-based answer for patients.',
                  enabled: true,
                  order: current.length + 1,
                };
                updateFaqsSection({
                  items: [...current, newFaq],
                });
              }}
              className="px-3.5 py-2 rounded-xl bg-[#10877A] text-white text-xs font-semibold hover:bg-[#0c6b61] transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add FAQ</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={config.faqsSection?.heading || ''}
                onChange={(e) => updateFaqsSection({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Section Subheading
              </label>
              <input
                type="text"
                value={config.faqsSection?.subheading || ''}
                onChange={(e) => updateFaqsSection({ subheading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
          </div>

          <div className="space-y-4 pt-2">
            {(config.faqsSection?.items || []).map((faq, idx) => (
              <div
                key={faq.id || idx}
                className="p-4 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-700">Q{idx + 1}: {faq.question}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const items = (config.faqsSection?.items || []).filter((_, i) => i !== idx);
                      updateFaqsSection({ items });
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Question</label>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => {
                        const items = [...(config.faqsSection?.items || [])];
                        items[idx] = { ...items[idx], question: e.target.value };
                        updateFaqsSection({ items });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Answer</label>
                    <textarea
                      rows={3}
                      value={faq.answer}
                      onChange={(e) => {
                        const items = [...(config.faqsSection?.items || [])];
                        items[idx] = { ...items[idx], answer: e.target.value };
                        updateFaqsSection({ items });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 10: FINAL CTA BANNER
          ========================================================================= */}
      {activeTab === 'cta' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <h2 className="text-lg font-bold text-gray-900">Final Call to Action Banner</h2>
            <p className="text-xs text-gray-500">
              The bottom conversion banner for appointment scheduling and phone inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Banner Headline
              </label>
              <input
                type="text"
                value={config.finalCta?.heading || ''}
                onChange={(e) => updateFinalCta({ heading: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Banner Description
              </label>
              <textarea
                rows={3}
                value={config.finalCta?.description || ''}
                onChange={(e) => updateFinalCta({ description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Primary Button Text
              </label>
              <input
                type="text"
                value={config.finalCta?.primaryCtaText || ''}
                onChange={(e) => updateFinalCta({ primaryCtaText: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Primary Button Link
              </label>
              <input
                type="text"
                value={config.finalCta?.primaryCtaLink || ''}
                onChange={(e) => updateFinalCta({ primaryCtaLink: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-mono text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Secondary Button Text
              </label>
              <input
                type="text"
                value={config.finalCta?.secondaryCtaText || ''}
                onChange={(e) => updateFinalCta({ secondaryCtaText: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Secondary Button Link
              </label>
              <input
                type="text"
                value={config.finalCta?.secondaryCtaLink || ''}
                onChange={(e) => updateFinalCta({ secondaryCtaLink: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-mono text-xs"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
