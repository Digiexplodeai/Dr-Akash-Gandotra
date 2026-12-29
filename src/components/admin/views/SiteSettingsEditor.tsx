import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Save, Settings, Download, RefreshCw, Database } from 'lucide-react';

export const SiteSettingsEditor: React.FC = () => {
  const [showResetModal, setShowResetModal] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const {
    siteSettings,
    setSiteSettings,
    saveToServer,
    isSaving,
    resetToDefaults,
    showToast,
    doctorProfile,
    services,
    procedures,
    blogs,
    faqs,
    testimonials,
  } = useCMS();

  const handleChange = (field: keyof typeof siteSettings, val: any) => {
    setSiteSettings((prev) => ({ ...prev, [field]: val }));
  };

  const handleSave = async () => {
    await saveToServer();
  };

  const exportFullBackup = () => {
    const fullBackup = {
      exportedAt: new Date().toISOString(),
      siteSettings,
      doctorProfile,
      services,
      procedures,
      blogs,
      faqs,
      testimonials,
    };
    const blob = new Blob([JSON.stringify(fullBackup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dr-akash-gandotra-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CMS backup downloaded successfully');
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">System & General Settings</h1>
          <p className="text-sm text-gray-500 mt-1">
            Global clinic metadata, data backup JSON export, and system configuration.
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

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <h2 className="text-lg font-bold text-gray-900 pb-3 border-b border-gray-100 flex items-center gap-2">
          <Settings className="w-4 h-4 text-[#0C9586]" />
          <span>General Website Configuration</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Website Brand Name
            </label>
            <input
              type="text"
              value={siteSettings.siteName}
              onChange={(e) => handleChange('siteName', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Doctor Display Name
            </label>
            <input
              type="text"
              value={siteSettings.doctorName}
              onChange={(e) => handleChange('doctorName', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Hospital Name
            </label>
            <input
              type="text"
              value={siteSettings.hospitalName}
              onChange={(e) => handleChange('hospitalName', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Official Email
            </label>
            <input
              type="email"
              value={siteSettings.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <h2 className="text-lg font-bold text-gray-900 pb-3 border-b border-gray-100 flex items-center gap-2">
          <Database className="w-4 h-4 text-[#0C9586]" />
          <span>Data Backup & Recovery</span>
        </h2>

        <p className="text-xs text-gray-500">
          Export a complete JSON snapshot of all website content, doctor profile, clinical services, blogs, FAQs, and settings.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={exportFullBackup}
            className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold text-xs flex items-center gap-2 transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download Complete Website Backup (.json)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setConfirmText('');
              setShowResetModal(true);
            }}
            className="px-4 py-2.5 rounded-xl border border-red-200 hover:bg-red-50 text-red-600 font-semibold text-xs flex items-center gap-2 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Restore Factory Clinical Defaults</span>
          </button>
        </div>
      </div>

      {/* Typed Confirmation Modal for Factory Reset */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm factory reset"
        >
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-red-100 space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Restore Factory Clinical Defaults?</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              This will overwrite all current CMS content, doctor profile edits, services, blogs, FAQs, and settings. Type <strong className="text-red-600">CONFIRM</strong> below to proceed.
            </p>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="Type CONFIRM"
              className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:border-red-500"
            />
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowResetModal(false);
                  setConfirmText('');
                }}
                className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={confirmText.trim().toUpperCase() !== 'CONFIRM'}
                onClick={() => {
                  resetToDefaults();
                  setShowResetModal(false);
                  setConfirmText('');
                }}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Reset to Defaults
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
