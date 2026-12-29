import React from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Save, Sliders, CheckCircle, Search, Phone, Calendar } from 'lucide-react';
import { ImageUploader } from '../ImageUploader';

export const HeaderEditor: React.FC = () => {
  const { headerConfig, setHeaderConfig, saveToServer, isSaving, updateGlobalDoctor } = useCMS();

  const handleChange = (field: keyof typeof headerConfig, val: any) => {
    setHeaderConfig((prev) => ({ ...prev, [field]: val }));
  };

  const handleSave = async () => {
    await saveToServer();
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Header & Navigation Bar</h1>
          <p className="text-sm text-gray-500 mt-1">
            Configure clinic logo upload, doctor identity, hospital affiliation, and quick action buttons.
          </p>
        </div>

        <button
          type="button"
          disabled={isSaving}
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-[#0C9586] hover:bg-[#0A8577] text-white font-semibold text-sm shadow-md shadow-[#0C9586]/20 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving Header...' : 'Save & Publish Live'}</span>
        </button>
      </div>

      {/* Brand & Identity Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-2xl bg-[#0C9586]/10 text-[#0C9586] flex items-center justify-center">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Clinic Brand Identity</h2>
            <p className="text-xs text-gray-400">Doctor branding in the top navigation bar</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Logo Upload */}
          <div className="md:col-span-2">
            <ImageUploader
              label="Header Clinic Logo"
              value={headerConfig.logoUrl}
              onChange={(url) => handleChange('logoUrl', url)}
              helperText="Upload transparent PNG or SVG logo. If left blank, the doctor monogram will be displayed."
              aspectRatio="square"
            />
          </div>

          {/* Monogram Text */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Monogram Initials Fallback
            </label>
            <input
              type="text"
              maxLength={4}
              value={headerConfig.logoText || 'AG'}
              onChange={(e) => handleChange('logoText', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-bold"
              placeholder="AG"
            />
          </div>

          {/* Doctor Name */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Doctor Display Name
            </label>
            <input
              type="text"
              value={headerConfig.doctorName}
              onChange={(e) => {
                handleChange('doctorName', e.target.value);
                updateGlobalDoctor({ doctorName: e.target.value });
              }}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-semibold"
              placeholder="Dr. Akash Gandotra"
            />
          </div>

          {/* Qualifications & Credentials */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Credentials Line
            </label>
            <input
              type="text"
              value={headerConfig.credentials}
              onChange={(e) => handleChange('credentials', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="DM Hepatology • PGIMER"
            />
          </div>

          {/* Hospital Name */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Hospital Location Line
            </label>
            <input
              type="text"
              value={headerConfig.hospitalName}
              onChange={(e) => {
                handleChange('hospitalName', e.target.value);
                updateGlobalDoctor({ hospitalName: e.target.value });
              }}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="Livasa Hospital, Mohali"
            />
          </div>
        </div>
      </div>

      {/* Header Action Buttons Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <h2 className="text-lg font-bold text-gray-900 pb-3 border-b border-gray-100">
          Quick Action Buttons & Search
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* OPD Call Button */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#0C9586]" />
              <span>OPD Call Button Label</span>
            </label>
            <input
              type="text"
              value={headerConfig.opdButtonText}
              onChange={(e) => handleChange('opdButtonText', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="Livasa OPD"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              OPD Phone Dial Link
            </label>
            <input
              type="text"
              value={headerConfig.opdButtonLink}
              onChange={(e) => handleChange('opdButtonLink', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="tel:+919876543210"
            />
          </div>

          {/* Book Appointment CTA */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#0C9586]" />
              <span>Primary CTA Button Label</span>
            </label>
            <input
              type="text"
              value={headerConfig.appointmentButtonText}
              onChange={(e) => handleChange('appointmentButtonText', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="Book Appointment"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Primary CTA Link
            </label>
            <input
              type="text"
              value={headerConfig.appointmentButtonLink}
              onChange={(e) => handleChange('appointmentButtonLink', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="/appointment"
            />
          </div>

          {/* Search Toggle */}
          <div className="md:col-span-2 pt-2">
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={headerConfig.showSearch !== false}
                onChange={(e) => handleChange('showSearch', e.target.checked)}
                className="w-5 h-5 rounded-lg text-[#0C9586] focus:ring-[#0C9586] border-gray-300"
              />
              <div>
                <span className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5 text-[#0C9586]" />
                  <span>Show Quick Search Icon in Header</span>
                </span>
                <p className="text-xs text-gray-400">
                  Allows visitors to search for conditions, treatments, and procedures with Cmd+K.
                </p>
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
