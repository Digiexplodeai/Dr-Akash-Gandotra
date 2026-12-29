import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { VIDEO_THUMBNAIL_BY_TOPIC, resolveSafeImageUrl } from '../assets/media';
import { Play, X, Video as VideoIcon } from 'lucide-react';
import { VideoItem } from '../types';

export const Videos: React.FC = () => {
  const { videos } = useCMS();
  const [activeVideoModal, setActiveVideoModal] = useState<VideoItem | null>(null);

  return (
    <div className="pt-24 pb-20 bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-[#071D25] text-[#F7F8F5] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#008F83]/20 border border-[#008F83]/40 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
            <VideoIcon className="w-3.5 h-3.5" />
            Educational Video Library
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Video Insights & Patient Guidance
          </h1>
          <p className="text-base sm:text-lg text-[#B7E9DC]/80 leading-relaxed font-normal">
            Short, structured educational explanations by Dr. Akash Gandotra on liver wellness, endoscopy reassurance, and digestive care.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((v, idx) => (
            <div
              key={v.id}
              onClick={() => setActiveVideoModal(v)}
              className="bg-white rounded-3xl overflow-hidden border border-[#008F83]/15 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group"
            >
              <div className="relative h-52 overflow-hidden bg-black">
                <img
                  src={resolveSafeImageUrl(v.thumbnailUrl, VIDEO_THUMBNAIL_BY_TOPIC[idx % VIDEO_THUMBNAIL_BY_TOPIC.length])}
                  alt={v.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#C8AD7F] text-[#071D25] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm text-[10px] font-semibold text-[#C8AD7F]">
                    {v.category}
                  </span>
                  <span className="text-[11px] font-mono">{v.duration}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-heading font-bold text-lg text-[#071D25] group-hover:text-[#008F83] transition-colors leading-snug">
                  {v.title}
                </h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  {v.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {activeVideoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={() => setActiveVideoModal(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#071D25] border border-[#008F83]/40 rounded-3xl overflow-hidden shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="font-heading font-semibold text-sm text-[#C8AD7F]">
                {activeVideoModal.title}
              </div>
              <button
                onClick={() => setActiveVideoModal(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="aspect-video bg-black flex items-center justify-center relative">
              <img
                src={resolveSafeImageUrl(activeVideoModal.thumbnailUrl, VIDEO_THUMBNAIL_BY_TOPIC[0])}
                alt={activeVideoModal.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-black/40">
                <div className="w-16 h-16 rounded-full bg-[#C8AD7F] text-[#071D25] flex items-center justify-center mb-3 shadow-2xl">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <div className="text-sm font-semibold">Educational Video Series</div>
                <p className="text-xs text-gray-300 max-w-sm mt-1">
                  {activeVideoModal.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
