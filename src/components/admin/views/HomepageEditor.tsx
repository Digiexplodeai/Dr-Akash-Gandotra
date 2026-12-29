import React from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Save, Sparkles, Layout, CheckCircle, ExternalLink } from 'lucide-react';
import { ImageUploader } from '../ImageUploader';

export const HomepageEditor: React.FC = () => {
  const { heroConfig, setHeroConfig, saveToServer, isSaving, hasUnsavedChanges } = useCMS();

  const handleHeroChange = (field: keyof typeof heroConfig, val: any) => {
    setHeroConfig((prev) => ({ ...prev, [field]: val }));
  };

  const handleSave = async () => {
    await saveToServer();
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Homepage Editor</h1>
          <p className="text-sm text-gray-500 mt-1">
            Customize the primary hero headlines, supporting clinical copy, CTAs, and background visual elements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-[#0C9586] hover:bg-[#0A8577] text-white font-semibold text-sm shadow-md shadow-[#0C9586]/20 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving Changes...' : 'Save & Publish Live'}</span>
          </button>
        </div>
      </div>

      {/* Hero Section Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-2xl bg-[#0C9586]/10 text-[#0C9586] flex items-center justify-center">
            <Layout className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Hero & Above-The-Fold Section</h2>
            <p className="text-xs text-gray-400">First impression text seen by visiting patients</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Eyebrow badge text */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Eyebrow Badge Label
            </label>
            <input
              type="text"
              value={heroConfig.eyebrow}
              onChange={(e) => handleHeroChange('eyebrow', e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="e.g. GASTROENTEROLOGY • HEPATOLOGY • ADVANCED ENDOSCOPY"
            />
          </div>

          {/* Main Headline */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Primary Headline (Use Enter for line break)
            </label>
            <textarea
              rows={2}
              value={heroConfig.mainHeadline}
              onChange={(e) => handleHeroChange('mainHeadline', e.target.value)}
              className="w-full px-4 py-2.5 text-base font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white resize-y"
              placeholder="Understand Your Gut.&#10;Protect Your Liver."
            />
            <p className="text-xs text-gray-400 mt-1">
              Line breaks in this box will format into the two-line layout on desktop.
            </p>
          </div>

          {/* Accent Subheading */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Golden Accent Subheading (Italic Serif)
            </label>
            <input
              type="text"
              value={heroConfig.secondaryHeadline}
              onChange={(e) => handleHeroChange('secondaryHeadline', e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white text-[#D5A34F] font-serif"
              placeholder="Precision Digestive & Hepatobiliary Care at Livasa Hospital, Mohali"
            />
          </div>

          {/* Supporting Clinical Copy */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Supporting Body Copy
            </label>
            <textarea
              rows={3}
              value={heroConfig.supportingCopy}
              onChange={(e) => handleHeroChange('supportingCopy', e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white resize-y leading-relaxed"
              placeholder="Personalised, evidence-informed clinical evaluation for liver, digestive and biliary conditions with modern diagnostic and endoscopic approaches."
            />
          </div>

          {/* Primary CTA Button */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Primary CTA Button Text
            </label>
            <input
              type="text"
              value={heroConfig.primaryCtaText}
              onChange={(e) => handleHeroChange('primaryCtaText', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="Book Consultation"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Primary CTA Button Link
            </label>
            <input
              type="text"
              value={heroConfig.primaryCtaLink}
              onChange={(e) => handleHeroChange('primaryCtaLink', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="/appointment"
            />
          </div>

          {/* Secondary CTA Button */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Secondary CTA Button Text
            </label>
            <input
              type="text"
              value={heroConfig.secondaryCtaText}
              onChange={(e) => handleHeroChange('secondaryCtaText', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="Explore Clinical Care"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Secondary CTA Button Link
            </label>
            <input
              type="text"
              value={heroConfig.secondaryCtaLink}
              onChange={(e) => handleHeroChange('secondaryCtaLink', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="/services"
            />
          </div>

          {/* Hero Image Upload from Device */}
          <div className="md:col-span-2 pt-2">
            <ImageUploader
              label="Hero Background / Specialty Visual"
              value={heroConfig.backgroundImg}
              onChange={(url) => handleHeroChange('backgroundImg', url)}
              helperText="Upload a clinical hero banner or doctor portrait directly from your device"
              aspectRatio="video"
            />
          </div>
        </div>
      </div>

      {/* Live Preview Bar */}
      <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-2 text-emerald-800 text-xs font-semibold">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>Changes will immediately update the live public homepage upon saving.</span>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="px-4 py-2 rounded-xl bg-[#0C9586] hover:bg-[#0A8577] text-white text-xs font-bold shadow-sm"
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
};
