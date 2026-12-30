import React from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Save, Globe, Search, Share2 } from 'lucide-react';
import { ImageUploader } from '../ImageUploader';

export const SEOSettingsEditor: React.FC = () => {
  const { seoSettings, setSeoSettings, saveToServer, isSaving } = useCMS();

  const handleChange = (field: keyof typeof seoSettings, val: any) => {
    setSeoSettings((prev) => ({ ...prev, [field]: val }));
  };

  const handleSave = async () => {
    await saveToServer();
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">SEO & Social Meta Tags</h1>
          <p className="text-sm text-gray-500 mt-1">
            Optimize search engine ranking for liver care keywords in Mohali, Chandigarh, and Punjab.
          </p>
        </div>

        <button
          type="button"
          disabled={isSaving}
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-[#0C9586] hover:bg-[#0A8577] text-white font-semibold text-sm shadow-md shadow-[#0C9586]/20 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving...' : 'Save & Publish Live'}</span>
        </button>
      </div>

      {/* Google Search Snippet Preview */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 text-[#0C9586]">
          <Search className="w-4 h-4" />
          <span>Google Search SERP Preview</span>
        </h2>

        <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 max-w-2xl space-y-1">
          <div className="text-xs text-[#202124] flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-emerald-700 text-[10px] text-white flex items-center justify-center font-bold">
              L
            </span>
            <span className="truncate">https://www.tricitylivercare.com</span>
          </div>
          <h3 className="text-blue-800 hover:underline cursor-pointer text-lg font-medium leading-snug">
            {seoSettings.metaTitle || 'Dr. Akash Gandotra | DM Hepatology (PGIMER) | Livasa Hospital'}
          </h3>
          <p className="text-xs text-[#4d5156] leading-relaxed">
            {seoSettings.metaDescription ||
              'Leading liver specialist and gastroenterologist in Mohali & Chandigarh. Advanced endoscopic care, cirrhosis management, and fatty liver treatments at Livasa Hospital.'}
          </p>
        </div>
      </div>

      {/* Form Fields */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
            Default Page Meta Title
          </label>
          <input
            type="text"
            value={seoSettings.metaTitle}
            onChange={(e) => handleChange('metaTitle', e.target.value)}
            className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-medium"
            placeholder="Dr. Akash Gandotra | DM Hepatology (PGIMER) | Livasa Hospital Mohali"
          />
          <span className="text-[11px] text-gray-400 mt-1 block">
            Recommended length: 50-60 characters ({seoSettings.metaTitle.length} chars)
          </span>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
            Default Meta Description
          </label>
          <textarea
            rows={3}
            value={seoSettings.metaDescription}
            onChange={(e) => handleChange('metaDescription', e.target.value)}
            className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white resize-y"
            placeholder="Comprehensive description for search engines..."
          />
          <span className="text-[11px] text-gray-400 mt-1 block">
            Recommended length: 150-160 characters ({seoSettings.metaDescription.length} chars)
          </span>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
            Meta Keywords (Comma separated)
          </label>
          <input
            type="text"
            value={seoSettings.metaKeywords}
            onChange={(e) => handleChange('metaKeywords', e.target.value)}
            className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
            placeholder="Hepatologist Mohali, Gastroenterologist Chandigarh, Liver Specialist PGIMER..."
          />
        </div>

        <ImageUploader
          label="Social Share OpenGraph (OG) Preview Image"
          value={seoSettings.ogImage}
          onChange={(url) => handleChange('ogImage', url)}
          helperText="Image displayed when page is shared on WhatsApp, Facebook, LinkedIn, Twitter"
          aspectRatio="video"
        />

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
            Google Analytics / GTM Measurement ID (Optional)
          </label>
          <input
            type="text"
            value={seoSettings.googleAnalyticsId || ''}
            onChange={(e) => handleChange('googleAnalyticsId', e.target.value)}
            className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-mono"
            placeholder="G-XXXXXXXXXX"
          />
        </div>
      </div>
    </div>
  );
};
