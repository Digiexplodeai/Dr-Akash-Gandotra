import React from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Save, FileText, CheckCircle, ShieldAlert } from 'lucide-react';
import { ImageUploader } from '../ImageUploader';

export const FooterEditor: React.FC = () => {
  const { footerConfig, setFooterConfig, saveToServer, isSaving } = useCMS();

  const handleChange = (field: keyof typeof footerConfig, val: any) => {
    setFooterConfig((prev) => ({ ...prev, [field]: val }));
  };

  const handleSave = async () => {
    await saveToServer();
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Footer & Legal Notice</h1>
          <p className="text-sm text-gray-500 mt-1">
            Edit medical disclaimers, copyright notice, clinic overview paragraph, and footer logo branding.
          </p>
        </div>

        <button
          type="button"
          disabled={isSaving}
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-[#0C9586] hover:bg-[#0A8577] text-white font-semibold text-sm shadow-md shadow-[#0C9586]/20 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving Footer...' : 'Save & Publish Live'}</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-2xl bg-[#0C9586]/10 text-[#0C9586] flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Footer Brand & Summary</h2>
            <p className="text-xs text-gray-400">Content displayed at the base of every page</p>
          </div>
        </div>

        <div className="space-y-6">
          <ImageUploader
            label="Footer Logo (Optional)"
            value={footerConfig.logoUrl}
            onChange={(url) => handleChange('logoUrl', url)}
            helperText="Upload footer brand mark. If left empty, default monogram is used."
            aspectRatio="square"
          />

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Doctor Summary Paragraph
            </label>
            <textarea
              rows={3}
              value={footerConfig.shortDescription}
              onChange={(e) => handleChange('shortDescription', e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white resize-y"
              placeholder="Consultant Gastroenterologist and DM Hepatology Specialist (PGIMER)..."
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-[#D5A34F]" />
              <span>Medical Disclaimer Notice</span>
            </label>
            <textarea
              rows={3}
              value={footerConfig.disclaimerText}
              onChange={(e) => handleChange('disclaimerText', e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white resize-y"
              placeholder="Information provided on this website is intended solely for general educational purposes..."
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Copyright Notice Line
            </label>
            <input
              type="text"
              value={footerConfig.copyrightText}
              onChange={(e) => handleChange('copyrightText', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="© 2026 Dr. Akash Gandotra. All Rights Reserved. Livasa Hospital, Mohali."
            />
          </div>
        </div>
      </div>
    </div>
  );
};
