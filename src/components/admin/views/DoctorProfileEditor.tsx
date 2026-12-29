import React from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Save, User, Award, Plus, Trash2, Camera } from 'lucide-react';
import { ImageUploader } from '../ImageUploader';

export const DoctorProfileEditor: React.FC = () => {
  const { doctorProfile, setDoctorProfile, saveToServer, isSaving, updateGlobalDoctor, updateDoctorPhotoAndPersist } = useCMS();

  const handleProfileChange = (field: keyof typeof doctorProfile, val: any) => {
    setDoctorProfile((prev) => ({ ...prev, [field]: val }));
  };

  const handlePhotoChange = async (photoKey: keyof typeof doctorProfile.photos, url: string) => {
    await updateDoctorPhotoAndPersist(photoKey, url);
  };

  const handleBioParagraphChange = (index: number, text: string) => {
    setDoctorProfile((prev) => {
      const next = [...(prev.fullBio || [])];
      next[index] = text;
      return { ...prev, fullBio: next };
    });
  };

  const addBioParagraph = () => {
    setDoctorProfile((prev) => ({
      ...prev,
      fullBio: [...(prev.fullBio || []), ''],
    }));
  };

  const removeBioParagraph = (index: number) => {
    setDoctorProfile((prev) => ({
      ...prev,
      fullBio: (prev.fullBio || []).filter((_, i) => i !== index),
    }));
  };

  const handleSave = async () => {
    await saveToServer();
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Doctor Profile</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage Dr. Akash Gandotra's credentials, bio, clinical qualifications, and uploaded specialist portraits.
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

      {/* Basic Identity Information */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-2xl bg-[#0C9586]/10 text-[#0C9586] flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Physician Identity & Titles</h2>
            <p className="text-xs text-gray-400">Core doctor name, designations, and clinical credentials</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Doctor Full Name
            </label>
            <input
              type="text"
              value={doctorProfile.name}
              onChange={(e) => {
                handleProfileChange('name', e.target.value);
                updateGlobalDoctor({ doctorName: e.target.value });
              }}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-bold"
              placeholder="Dr. Akash Gandotra"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Medical Degrees & Qualifications
            </label>
            <input
              type="text"
              value={doctorProfile.qualifications}
              onChange={(e) => {
                handleProfileChange('qualifications', e.target.value);
                updateGlobalDoctor({ qualifications: e.target.value });
              }}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="MBBS, MD (Medicine), DM (Hepatology, PGIMER)"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Designation
            </label>
            <input
              type="text"
              value={doctorProfile.designation}
              onChange={(e) => handleProfileChange('designation', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="DM Hepatology (PGIMER) | Consultant Hepatologist & Gastroenterologist"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Primary Hospital Affiliation
            </label>
            <input
              type="text"
              value={doctorProfile.hospital}
              onChange={(e) => {
                handleProfileChange('hospital', e.target.value);
                updateGlobalDoctor({ hospitalName: e.target.value });
              }}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="Livasa Hospital, Mohali"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Department
            </label>
            <input
              type="text"
              value={doctorProfile.department}
              onChange={(e) => handleProfileChange('department', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="Hepatology & Gastroenterology"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Clinic Location
            </label>
            <input
              type="text"
              value={doctorProfile.location}
              onChange={(e) => handleProfileChange('location', e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
              placeholder="Livasa Hospital, Sector 71, Mohali, Punjab"
            />
          </div>
        </div>
      </div>

      {/* Doctor Photos Upload */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-2xl bg-[#D5A34F]/10 text-[#D5A34F] flex items-center justify-center">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Specialist Portraits & Media</h2>
            <p className="text-xs text-gray-400">Directly upload professional doctor photos from your device</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ImageUploader
            label="Hero Section Portrait Photo"
            value={doctorProfile.photos.hero}
            onChange={(url) => handlePhotoChange('hero', url)}
            onPersistToDatabase={(url) => updateDoctorPhotoAndPersist('hero', url)}
            helperText="Main portrait displayed in the hero section"
            aspectRatio="portrait"
          />

          <ImageUploader
            label="About Page Full Portrait"
            value={doctorProfile.photos.about}
            onChange={(url) => handlePhotoChange('about', url)}
            onPersistToDatabase={(url) => updateDoctorPhotoAndPersist('about', url)}
            helperText="Clinical portrait displayed on the detailed About page"
            aspectRatio="portrait"
          />

          <ImageUploader
            label="Mobile Header / Card Avatar"
            value={doctorProfile.photos.mobileHero}
            onChange={(url) => handlePhotoChange('mobileHero', url)}
            onPersistToDatabase={(url) => updateDoctorPhotoAndPersist('mobileHero', url)}
            helperText="Square crop for mobile screens and card headers"
            aspectRatio="square"
          />

          <ImageUploader
            label="Article Author Avatar"
            value={doctorProfile.photos.author}
            onChange={(url) => handlePhotoChange('author', url)}
            onPersistToDatabase={(url) => updateDoctorPhotoAndPersist('author', url)}
            helperText="Small circular avatar shown on blog and health education articles"
            aspectRatio="square"
          />
        </div>
      </div>

      {/* Bio Paragraphs */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Clinical Narrative & Biography</h2>
            <p className="text-xs text-gray-400">Paragraphs detailing Dr. Akash Gandotra's clinical journey and training</p>
          </div>
          <button
            type="button"
            onClick={addBioParagraph}
            className="px-3.5 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-700 flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Paragraph</span>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Short Bio Summary
            </label>
            <textarea
              rows={2}
              value={doctorProfile.bioSummary}
              onChange={(e) => handleProfileChange('bioSummary', e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
              Detailed Story Paragraphs
            </label>
            {(doctorProfile.fullBio || []).map((para, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 font-bold text-xs flex items-center justify-center shrink-0 mt-2">
                  {idx + 1}
                </span>
                <textarea
                  rows={3}
                  value={para}
                  onChange={(e) => handleBioParagraphChange(idx, e.target.value)}
                  className="flex-1 px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  placeholder={`Paragraph ${idx + 1}...`}
                />
                <button
                  type="button"
                  onClick={() => removeBioParagraph(idx)}
                  className="p-2 text-gray-400 hover:text-red-600 rounded-xl hover:bg-red-50 transition-colors mt-2"
                  title="Remove paragraph"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
