import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCMS } from '../../context/CMSContext';
import {
  BLOG_COVER_BY_TOPIC,
  VIDEO_THUMBNAIL_BY_TOPIC,
  resolveSafeImageUrl,
} from '../../assets/media';
import { SafeImage, SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import {
  SplitTextReveal,
  CinematicImageMask,
  SharedLayoutTabs,
  CinematicReveal,
} from '../common/LuxuryMotion';
import { ArrowRight, Play, X } from 'lucide-react';
import { VideoItem } from '../../types';

interface HealthInsightsCompactProps {
  onNavigate: (path: string) => void;
}

const INSIGHT_TABS = [
  { id: 'articles', label: 'Articles' },
  { id: 'videos', label: 'Videos' },
];

/**
 * Phase 9 Section 08 — Editorial Health Insights Bento
 * Crisp Porcelain White surface featuring 1 dominant lead article/video bento card
 * paired with 2 clean supporting cards and animated SharedLayoutTabs switching.
 */
export const HealthInsightsCompact: React.FC<HealthInsightsCompactProps> = ({ onNavigate }) => {
  const { blogs, videos } = useCMS();
  const [tab, setTab] = useState<string>('articles');
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const featuredBlogs = useMemo(() => blogs.slice(0, 3), [blogs]);
  const featuredVideos = useMemo(() => videos.slice(0, 3), [videos]);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F7F8F5] text-[#071D25]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div>
            <SectionLabel index="06">Health Insights</SectionLabel>
            <SplitTextReveal
              as="h2"
              className="font-heading font-bold text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08] tracking-[-0.032em] mt-3 text-[#071D25]"
            >
              Evidence-based{' '}
              <span className="font-accent-serif text-[1.08em] font-medium text-[#064E47]">
                patient guides.
              </span>
            </SplitTextReveal>
          </div>

          <SharedLayoutTabs
            tabs={INSIGHT_TABS}
            activeId={tab}
            onChange={setTab}
            layoutId="p9-insights-underline"
            tone="light"
            ariaLabel="Health insights media type"
          />
        </div>

        <AnimatePresence mode="wait">
          {tab === 'articles' && featuredBlogs.length > 0 ? (
            <motion.div
              key="articles"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              {/* Dominant Lead Bento Article */}
              <CinematicReveal delay={0.05} className="lg:col-span-7 flex">
                <button
                  type="button"
                  onClick={() => onNavigate(`/blog/${featuredBlogs[0].slug}`)}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
                    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
                  }}
                  className="spotlight-bento w-full group text-left rounded-[28px] overflow-hidden bg-white border border-[#071D25]/8 hover:border-[#008F83]/45 shadow-[0_18px_46px_-26px_rgba(7,29,37,0.16)] transition-all duration-300 flex flex-col"
                >
                  <CinematicImageMask className="aspect-[16/9] w-full bg-[#ECEFE9] overflow-hidden">
                    <SafeImage
                      src={resolveSafeImageUrl(featuredBlogs[0].coverImage, BLOG_COVER_BY_TOPIC[0])}
                      fallbackSrc={BLOG_COVER_BY_TOPIC[0]}
                      alt={featuredBlogs[0].title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </CinematicImageMask>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008F83]">
                        Featured · {featuredBlogs[0].category} · {featuredBlogs[0].readTime || '4 min read'}
                      </p>
                      <h3 className="font-heading font-bold text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.16] tracking-[-0.025em] text-[#071D25] group-hover:text-[#064E47] transition-colors mt-2">
                        {featuredBlogs[0].title}
                      </h3>
                      <p className="text-[14.5px] text-[#45585F] leading-relaxed mt-2.5 line-clamp-2 max-w-[56ch]">
                        {featuredBlogs[0].excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[#071D25] group-hover:text-[#008F83] transition-colors">
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 editorial-arrow" />
                    </span>
                  </div>
                </button>
              </CinematicReveal>

              {/* Two Supporting Bento Articles */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div className="space-y-5 flex-1 flex flex-col">
                  {featuredBlogs.slice(1, 3).map((post, idx) => {
                    const fallback = BLOG_COVER_BY_TOPIC[(idx + 1) % BLOG_COVER_BY_TOPIC.length];
                    return (
                      <CinematicReveal key={post.id} delay={0.12 + idx * 0.08} className="flex-1 flex">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/blog/${post.slug}`)}
                          className="group w-full text-left rounded-[24px] p-4 bg-white border border-[#071D25]/8 hover:border-[#008F83]/40 shadow-[0_12px_32px_-20px_rgba(7,29,37,0.12)] flex items-center gap-4 sm:gap-5 editorial-card-hover"
                        >
                          <div className="w-28 sm:w-32 aspect-[4/3] rounded-[16px] overflow-hidden bg-[#ECEFE9] shrink-0">
                            <SafeImage
                              src={resolveSafeImageUrl(post.coverImage, fallback)}
                              fallbackSrc={fallback}
                              alt={post.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.07]"
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1.5">
                            <p className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#008F83]">
                              {post.category}
                            </p>
                            <h3 className="font-heading font-bold text-[17px] leading-[1.24] tracking-[-0.018em] text-[#071D25] group-hover:text-[#064E47] transition-colors line-clamp-2">
                              {post.title}
                            </h3>
                            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#071D25]/70 group-hover:text-[#008F83]">
                              <span>Read</span>
                              <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
                            </span>
                          </div>
                        </button>
                      </CinematicReveal>
                    );
                  })}
                </div>

                <div className="flex justify-start lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onNavigate('/blog')}
                    className="btn-slide-dark inline-flex items-center gap-2 rounded-full bg-[#071D25] text-[#F7F8F5] px-6 py-3.5 text-[13px] font-bold group"
                  >
                    <span>View All Articles</span>
                    <ArrowRight className="w-4 h-4 editorial-arrow" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="videos"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              {featuredVideos[0] && (
                <button
                  type="button"
                  onClick={() => setActiveVideo(featuredVideos[0])}
                  className="spotlight-bento lg:col-span-7 group text-left rounded-[28px] overflow-hidden bg-white border border-[#071D25]/8 hover:border-[#008F83]/45 shadow-[0_18px_46px_-26px_rgba(7,29,37,0.16)] flex flex-col"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#071D25]">
                    <SafeImage
                      src={resolveSafeImageUrl(featuredVideos[0].thumbnailUrl, VIDEO_THUMBNAIL_BY_TOPIC[0])}
                      fallbackSrc={VIDEO_THUMBNAIL_BY_TOPIC[0]}
                      alt={featuredVideos[0].title}
                      className="w-full h-full object-cover opacity-86 transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-[#071D25]/35 flex items-center justify-center">
                      <span className="w-15 h-15 rounded-full bg-[#F7F8F5]/95 text-[#071D25] flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008F83]">
                        Featured · {featuredVideos[0].category} · {featuredVideos[0].duration || 'Patient Guide'}
                      </p>
                      <h3 className="font-heading font-bold text-[clamp(1.4rem,2.3vw,1.95rem)] leading-[1.16] tracking-[-0.025em] text-[#071D25] group-hover:text-[#064E47] transition-colors mt-2">
                        {featuredVideos[0].title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[#071D25] group-hover:text-[#008F83]">
                      <span>Watch Guide</span>
                      <ArrowRight className="w-4 h-4 editorial-arrow" />
                    </span>
                  </div>
                </button>
              )}

              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div className="space-y-5 flex-1 flex flex-col">
                  {featuredVideos.slice(1, 3).map((video, idx) => {
                    const fallback = VIDEO_THUMBNAIL_BY_TOPIC[(idx + 1) % VIDEO_THUMBNAIL_BY_TOPIC.length];
                    return (
                      <button
                        key={video.id}
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="group w-full flex-1 text-left rounded-[24px] p-4 bg-white border border-[#071D25]/8 hover:border-[#008F83]/40 shadow-[0_12px_32px_-20px_rgba(7,29,37,0.12)] flex items-center gap-4 sm:gap-5 editorial-card-hover"
                      >
                        <div className="relative w-28 sm:w-32 aspect-[4/3] rounded-[16px] overflow-hidden bg-[#071D25] shrink-0">
                          <SafeImage
                            src={resolveSafeImageUrl(video.thumbnailUrl, fallback)}
                            fallbackSrc={fallback}
                            alt={video.title}
                            className="w-full h-full object-cover opacity-86 transition-transform duration-500 group-hover:scale-[1.07]"
                          />
                          <div className="absolute inset-0 bg-[#071D25]/35 flex items-center justify-center">
                            <span className="w-9 h-9 rounded-full bg-[#F7F8F5]/94 text-[#071D25] flex items-center justify-center">
                              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                            </span>
                          </div>
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#008F83]">
                            {video.category}
                          </p>
                          <h3 className="font-heading font-bold text-[17px] leading-[1.24] tracking-[-0.018em] text-[#071D25] group-hover:text-[#064E47] transition-colors line-clamp-2">
                            {video.title}
                          </h3>
                          <p className="text-[12px] text-[#45585F] tabular-nums">
                            {video.duration || 'Patient Guide'}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-start lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onNavigate('/videos')}
                    className="btn-slide-dark inline-flex items-center gap-2 rounded-full bg-[#071D25] text-[#F7F8F5] px-6 py-3.5 text-[13px] font-bold group"
                  >
                    <span>Open Video Library</span>
                    <ArrowRight className="w-4 h-4 editorial-arrow" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[90] bg-[#071D25]/86 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-[28px] bg-[#064E47] overflow-hidden border border-[#B7E9DC]/25 shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/12">
                <h3 className="font-heading font-bold text-[18px] text-[#F7F8F5] truncate pr-4">
                  {activeVideo.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#F7F8F5]/80 hover:text-white hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 text-center space-y-4">
                <p className="text-[14px] text-[#B7E9DC]/90 max-w-lg mx-auto">
                  {activeVideo.description || 'Educational patient guide by Dr. Akash Gandotra.'}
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
                  <div className="rounded-2xl bg-[#071D25] border border-white/12 aspect-video flex flex-col items-center justify-center gap-3 px-6">
                    <p className="text-[13.5px] text-[#B7E9DC]/80">
                      Video preview will play once an embedded link is configured in the CMS portal.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveVideo(null);
                        onNavigate('/videos');
                      }}
                      className="rounded-full bg-[#B7E9DC] text-[#071D25] font-bold text-[12.5px] px-5 py-2.5"
                    >
                      Open Video Library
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
