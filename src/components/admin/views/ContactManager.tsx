import React from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Save, Phone, Mail, MapPin, Clock, MessageSquare, AlertCircle } from 'lucide-react';

export const ContactManager: React.FC = () => {
  const { siteSettings, setSiteSettings, saveToServer, isSaving, updateGlobalContact } = useCMS();

  const handleChange = (field: keyof typeof siteSettings, val: string) => {
    setSiteSettings((prev) => ({ ...prev, [field]: val }));
    updateGlobalContact({ [field]: val });
  };

  const handleSave = async () => {
    await saveToServer();
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Contact & OPD Locations</h1>
          <p className="text-sm text-gray-500 mt-1">
            Global sync for OPD telephone numbers, WhatsApp, hospital location, and consultation hours.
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
          <Phone className="w-4 h-4 text-[#0C9586]" />
          <span>Telephony & Messaging</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Primary OPD Appointment Phone
            </label>
            <input
              type="text"
              value={siteSettings.primaryPhone}
              onChange={(e) => handleChange('primaryPhone', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-mono font-medium"
              placeholder="+91 98765 43210"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp Consultation Number</span>
            </label>
            <input
              type="text"
              value={siteSettings.whatsappNumber}
              onChange={(e) => handleChange('whatsappNumber', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-mono font-medium"
              placeholder="+91 98765 43210"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-red-500" />
              <span>Emergency 24x7 Helpline</span>
            </label>
            <input
              type="text"
              value={siteSettings.emergencyPhone || ''}
              onChange={(e) => handleChange('emergencyPhone', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-mono font-medium"
              placeholder="0172-521-2222"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-500" />
              <span>Official Email Address</span>
            </label>
            <input
              type="email"
              value={siteSettings.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="care@drakashgandotra.com"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <h2 className="text-lg font-bold text-gray-900 pb-3 border-b border-gray-100 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#0C9586]" />
          <span>Hospital Address & Map</span>
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Hospital & Center Name
            </label>
            <input
              type="text"
              value={siteSettings.hospitalName}
              onChange={(e) => handleChange('hospitalName', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-semibold"
              placeholder="Livasa Hospital, Mohali"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Full Physical Address
            </label>
            <textarea
              rows={2}
              value={siteSettings.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="Livasa Hospital, Sector 71, Mohali, Punjab 160071"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                City / Region
              </label>
              <input
                type="text"
                value={siteSettings.city}
                onChange={(e) => handleChange('city', e.target.value)}
                className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                placeholder="Mohali, Punjab"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                OPD Timings Overview
              </label>
              <input
                type="text"
                value={siteSettings.opdTiming}
                onChange={(e) => handleChange('opdTiming', e.target.value)}
                className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                placeholder="Mon - Sat: 10:00 AM - 4:00 PM"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Google Maps Embed / Link
            </label>
            <input
              type="text"
              value={siteSettings.googleMapsUrl}
              onChange={(e) => handleChange('googleMapsUrl', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-mono text-xs"
              placeholder="https://maps.google.com/?q=Livasa+Hospital+Mohali"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
