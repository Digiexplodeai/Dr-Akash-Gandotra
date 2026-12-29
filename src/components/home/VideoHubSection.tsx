import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCMS } from '../../context/CMSContext';
import { VIDEO_THUMBNAIL_BY_TOPIC, resolveSafeImageUrl } from '../../assets/media';
import { SafeImage, SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import { RevealText, ScrollReveal } from '../common/MotionEngine';
import { Play, X, ArrowRight } from 'lucide-react';
import { VideoItem } from '../../types';

interface VideoHubSectionProps {
  onNavigate: (path: string) => void;
}

export const VideoHubSection: React.FC<VideoHubSectionProps> = ({ onNavigate }) => {
  const { videos } = useCMS();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(videos.map((v) => v.category))).slice(0, 4);
    return ['All', ...uniq];
  }, [videos]);

  const filtered = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? videos
        : videos.filter((v) => v.category === activeCategory);
    return list.slice(0, 4);
  }, [videos, activeCategory]);

  const featured = filtered[0];
  const supporting = filtered.slice(1);

  return (
    <section className="py-24 lg:py-28 bg-[#EFECE3]/65 text-[#081C2C] border-t border-[#081C2C]/8">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <SectionLabel>Patient Video Library</SectionLabel>
            <RevealText as="h2" className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] mt-4 font-normal">
              Clear explanations,{' '}
              <span className="italic text-[#007F80]">in plain language.</span>
            </RevealText>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[12.5px] font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#081C2C] text-[#F7F5EF]'
                    : 'bg-white text-[#081C2C]/75 border border-[#081C2C]/10 hover:text-[#081C2C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {featured && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Large Featured Video */}
            <ScrollReveal className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setActiveVideo(featured)}
                className="group text-left w-full block space-y-4"
              >
                <div className="relative rounded-[28px] overflow-hidden aspect-[16/10] bg-[#081C2C] border border-[#081C2C]/10 editorial-shadow">
                  <SafeImage
                    src={resolveSafeImageUrl(featured.thumbnailUrl, VIDEO_THUMBNAIL_BY_TOPIC[0])}
                    fallbackSrc={VIDEO_THUMBNAIL_BY_TOPIC[0]}
                    alt={featured.title}
                    className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04121D]/72 via-[#04121D]/20 to-transparent flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-[#F7F5EF]/95 text-[#081C2C] flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute left-6 right-6 bottom-5 text-[#F7F5EF]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C6A674]">
                      Featured · {featured.category} · {featured.duration || 'Patient Guide'}
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-[25px] sm:text-[28px] leading-[1.2] text-[#081C2C] group-hover:text-[#007F80] transition-colors font-normal">
                    {featured.title}
                  </h3>
                  <p className="text-[14.5px] text-[#4A5A67] mt-2 leading-relaxed max-w-[60ch]">
                    {featured.description}
                  </p>
                </div>
              </button>
            </ScrollReveal>

            {/* Supporting Videos with Distinct Thumbnails */}
            <div className="lg:col-span-5 space-y-4">
              {supporting.map((video, idx) => {
                const distinctFallback =
                  VIDEO_THUMBNAIL_BY_TOPIC[(idx + 1) % VIDEO_THUMBNAIL_BY_TOPIC.length];
                return (
                  <ScrollReveal key={video.id} delay={(idx + 1) * 0.08}>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="group w-full text-left rounded-[22px] bg-white border border-[#081C2C]/8 p-3.5 flex items-center gap-4 hover:border-[#007F80]/30 hover:shadow-[0_16px_38px_-22px_rgba(8,28,44,0.2)] transition-all"
                    >
                      <div className="relative w-32 sm:w-36 aspect-[16/10] rounded-2xl overflow-hidden bg-[#081C2C] shrink-0">
                        <SafeImage
                          src={resolveSafeImageUrl(video.thumbnailUrl, distinctFallback)}
                          fallbackSrc={distinctFallback}
                          alt={video.title}
                          className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#04121D]/30 flex items-center justify-center">
                          <span className="w-9 h-9 rounded-full bg-[#F7F5EF]/92 text-[#081C2C] flex items-center justify-center">
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          </span>
                        </div>
                      </div>
                      <div className="min-w-0 space-y-1 pr-2">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#007F80]">
                          {video.category}
                        </p>
                        <h3 className="font-serif text-[16.5px] leading-snug text-[#081C2C] group-hover:text-[#007F80] transition-colors line-clamp-2 font-normal">
                          {video.title}
                        </h3>
                        <p className="text-[11.5px] text-[#4A5A67] tabular-nums">
                          {video.duration || 'Patient Guide'}
                        </p>
                      </div>
                    </button>
                  </ScrollReveal>
                );
              })}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/videos')}
                  className="inline-flex items-center gap-2 text-[14px] font-bold text-[#081C2C] hover:text-[#007F80] transition-colors group"
                >
                  Open full video library
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Accessible Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[90] bg-[#04121D]/86 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#081C2C] rounded-[26px] overflow-hidden border border-[#C6A674]/30 shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <h3 className="font-serif text-[18px] text-[#F7F5EF] truncate pr-4">
                  {activeVideo.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#F7F5EF]/75 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 text-center space-y-5">
                <p className="text-[14.5px] text-[#B9E5DF]/85 max-w-xl mx-auto leading-relaxed">
                  {activeVideo.description || 'Educational patient overview prepared by Dr. Akash Gandotra.'}
                </p>
                {activeVideo.videoUrl && activeVideo.videoUrl.includes('youtube.com/embed') ? (
                  <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
                    <iframe
                      src={activeVideo.videoUrl}
                      title={activeVideo.title}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl overflow-hidden bg-[#04121D] border border-white/10 aspect-video flex flex-col items-center justify-center gap-3 px-6">
                    <p className="text-[13px] text-[#B9E5DF]/70">
                      Video preview will play once an embedded video link is configured in the CMS portal.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveVideo(null);
                        onNavigate('/videos');
                      }}
                      className="rounded-full bg-[#C6A674] text-[#081C2C] font-bold text-[12.5px] px-5 py-2.5"
                    >
                      Visit Video Hub
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
