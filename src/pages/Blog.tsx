import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { BLOG_COVER_BY_TOPIC, resolveSafeImageUrl } from '../assets/media';
import { SafeImage, SectionLabel } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  CinematicReveal,
  SharedLayoutTabs,
} from '../components/common/LuxuryMotion';
import { Calendar, Clock, Search, ArrowRight } from 'lucide-react';

interface BlogProps {
  onNavigate: (path: string) => void;
}

const CATEGORY_TABS = [
  { id: 'All', label: 'All Articles' },
  { id: 'Hepatology', label: 'Hepatology' },
  { id: 'Gastroenterology', label: 'Gastroenterology' },
  { id: 'Endoscopy', label: 'Endoscopy' },
  { id: 'Patient Guide', label: 'Patient Guide' },
];

export const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  const { blogs } = useCMS();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const published = blogs.filter((b) => b.status === 'published');

  const filtered = published.filter((b) => {
    const matchesCat = selectedCategory === 'All' || b.category === selectedCategory;
    const matchesSearch =
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25] min-h-screen">
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10 space-y-4">
          <SectionLabel tone="dark">Editorial Journal</SectionLabel>
          <MaskedTextReveal
            as="h1"
            triggerOnScroll={false}
            className="font-heading text-[clamp(2.4rem,5vw,4.1rem)] leading-[1.05] font-bold tracking-[-0.028em]"
          >
            Clinical Articles &amp; <span className="italic text-[#C8AD7F]">Patient Guides</span>
          </MaskedTextReveal>
          <p className="text-[15.5px] sm:text-[17px] text-[#B7E9DC]/85 max-w-[60ch] leading-relaxed">
            Evidence-based digestive and liver health articles authored by Dr. Akash Gandotra (DM Hepatology, PGIMER).
          </p>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 pt-10 space-y-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#071D25]/12 pb-6">
          <SharedLayoutTabs
            tabs={CATEGORY_TABS}
            activeId={selectedCategory}
            onChange={setSelectedCategory}
            layoutId="blog-category-tab"
            tone="light"
            ariaLabel="Article categories"
            className="border-b-0"
          />

          <div className="flex items-center gap-3 border-b border-[#071D25]/24 focus-within:border-[#008F83] pb-2 w-full lg:w-80 transition-colors">
            <Search className="w-4 h-4 text-[#008F83] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, symptoms..."
              className="w-full bg-transparent text-[14px] text-[#071D25] placeholder-[#45585F]/70 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((post, idx) => {
            const fallback = BLOG_COVER_BY_TOPIC[idx % BLOG_COVER_BY_TOPIC.length];
            return (
              <CinematicReveal key={post.id} delay={0.05 * (idx % 6)} className="flex">
                <article
                  onClick={() => onNavigate(`/blog/${post.slug}`)}
                  className="editorial-spotlight w-full bg-white border border-[#071D25]/10 hover:border-[#C8AD7F] transition-colors cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#ECEFE9]">
                      <SafeImage
                        src={resolveSafeImageUrl(post.coverImage, fallback)}
                        fallbackSrc={fallback}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6 space-y-2.5">
                      <div className="flex items-center gap-3 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#008F83]">
                        <span>{post.category}</span>
                        <span className="text-[#C8AD7F]">·</span>
                        <span className="inline-flex items-center gap-1 text-[#45585F] font-semibold">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="font-heading text-[24px] leading-[1.18] text-[#071D25] font-bold tracking-[-0.028em] group-hover:text-[#008F83] transition-colors">
                        {post.title}
                      </h2>

                      <p className="text-[13.5px] text-[#45585F] line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#071D25]/10 flex items-center justify-between text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#071D25] group-hover:text-[#008F83] transition-colors">
                    <span className="inline-flex items-center gap-1.5 text-[#45585F] tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#C8AD7F]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      Read
                      <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
                    </span>
                  </div>
                </article>
              </CinematicReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};
