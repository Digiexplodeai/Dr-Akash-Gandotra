import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { MEDIA, resolveSafeImageUrl } from '../assets/media';
import { Image as ImageIcon, X } from 'lucide-react';
import { GalleryItem } from '../types';

const GALLERY_FALLBACKS = [
  MEDIA.endoscopySuiteLuxury,
  MEDIA.clinicConsultationLounge,
  MEDIA.hospitalOpdExterior,
  MEDIA.medicalResearchEditorial,
  MEDIA.heroArchitectureBackdrop,
  MEDIA.biliaryErcpVisual,
];

export const Gallery: React.FC = () => {
  const { gallery } = useCMS();
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  return (
    <div className="pt-24 pb-20 bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-[#071D25] text-[#F7F8F5] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#008F83]/20 border border-[#008F83]/40 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5" />
            Clinical Facility
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Infrastructure & Endoscopy Suite
          </h1>
          <p className="text-base sm:text-lg text-[#B7E9DC]/80 leading-relaxed font-normal">
            State-of-the-art facilities, consultation chambers, and advanced diagnostic endoscopy units at Livasa Hospital, Mohali.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="bg-white rounded-3xl overflow-hidden border border-[#008F83]/15 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
            >
              <div className="relative h-64 overflow-hidden bg-black/10">
                <img
                  src={resolveSafeImageUrl(item.imageUrl, GALLERY_FALLBACKS[idx % GALLERY_FALLBACKS.length])}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#071D25]/90 backdrop-blur-md text-[10px] font-semibold text-[#C8AD7F] border border-[#C8AD7F]/30">
                  {item.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-base text-[#071D25] group-hover:text-[#008F83] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#071D25] border border-[#008F83]/40 rounded-3xl overflow-hidden shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="font-heading font-semibold text-sm text-[#C8AD7F]">
                {activePhoto.title}
              </div>
              <button
                onClick={() => setActivePhoto(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-4 bg-black flex items-center justify-center">
              <img
                src={resolveSafeImageUrl(activePhoto.imageUrl, GALLERY_FALLBACKS[0])}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] object-contain rounded-xl"
              />
            </div>

            <div className="p-4 text-xs text-[#B7E9DC]/80 border-t border-white/10">
              {activePhoto.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
