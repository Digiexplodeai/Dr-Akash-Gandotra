import React, { useState, useMemo } from 'react';
import { useCMS } from '../../context/CMSContext';
import { BLOG_COVER_BY_TOPIC, resolveSafeImageUrl } from '../../assets/media';
import { SafeImage, SectionLabel } from '../common/MotionPrimitives';
import { RevealText, MaskedImageReveal, ScrollReveal } from '../common/MotionEngine';
import { ArrowRight } from 'lucide-react';

interface BlogsSectionProps {
  onNavigate: (path: string) => void;
}

export const BlogsSection: React.FC<BlogsSectionProps> = ({ onNavigate }) => {
  const { blogs } = useCMS();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(blogs.map((b) => b.category))).slice(0, 4);
    return ['All', ...unique];
  }, [blogs]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return blogs.slice(0, 4);
    return blogs.filter((b) => b.category === activeCategory).slice(0, 4);
  }, [blogs, activeCategory]);

  const featured = filtered[0];
  const secondary = filtered.slice(1);

  return (
    <section className="py-24 lg:py-28 bg-[#F7F5EF] text-[#081C2C]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <SectionLabel>Health Insights</SectionLabel>
            <RevealText as="h2" className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] mt-4 font-normal">
              Editorial notes on{' '}
              <span className="italic text-[#007F80]">liver &amp; gut health.</span>
            </RevealText>
          </div>

          <ScrollReveal delay={0.08} className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[12.5px] font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#081C2C] text-[#F7F5EF]'
                    : 'bg-white text-[#081C2C]/72 border border-[#081C2C]/10 hover:text-[#081C2C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </ScrollReveal>
        </div>

        {featured && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Lead Featured Story */}
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onNavigate(`/blog/${featured.slug}`)}
                className="group text-left w-full block space-y-5"
              >
                <MaskedImageReveal className="rounded-[28px] overflow-hidden border border-[#081C2C]/8 bg-[#EFECE3] aspect-[16/10]">
                  <SafeImage
                    src={resolveSafeImageUrl(featured.coverImage, BLOG_COVER_BY_TOPIC[0])}
                    fallbackSrc={BLOG_COVER_BY_TOPIC[0]}
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </MaskedImageReveal>
                <div className="space-y-3">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#007F80]">
                    {featured.category} · {featured.readTime || '4 min read'}
                  </p>
                  <h3 className="font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.18] text-[#081C2C] group-hover:text-[#007F80] transition-colors font-normal">
                    {featured.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#4A5A67] max-w-[60ch]">
                    {featured.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#081C2C] group-hover:text-[#007F80] pt-1">
                    Read article
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            </div>

            {/* Secondary Stories with Distinct Small Visuals */}
            <div className="lg:col-span-5 border-t border-[#081C2C]/12">
              {secondary.map((post, idx) => {
                const distinctCover =
                  BLOG_COVER_BY_TOPIC[(idx + 1) % BLOG_COVER_BY_TOPIC.length];
                return (
                  <ScrollReveal key={post.id} delay={idx * 0.06}>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/blog/${post.slug}`)}
                      className="group w-full text-left py-6 border-b border-[#081C2C]/12 flex items-start gap-4"
                    >
                      <div className="w-24 h-20 rounded-2xl overflow-hidden bg-[#EFECE3] shrink-0">
                        <SafeImage
                          src={resolveSafeImageUrl(post.coverImage, distinctCover)}
                          fallbackSrc={distinctCover}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#007F80]">
                          {post.category} · {post.readTime || '4 min read'}
                        </p>
                        <h3 className="font-serif text-[18.5px] leading-[1.25] text-[#081C2C] group-hover:text-[#007F80] transition-colors font-normal line-clamp-2">
                          {post.title}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#081C2C]/35 group-hover:text-[#007F80] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                    </button>
                  </ScrollReveal>
                );
              })}

              <div className="pt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('/blog')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#081C2C]/18 hover:bg-[#081C2C] hover:text-[#F7F5EF] px-6 py-3 text-[13.5px] font-semibold transition-colors"
                >
                  All Health Articles
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
