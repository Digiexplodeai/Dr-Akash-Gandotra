import React from 'react';
import { useCMS } from '../context/CMSContext';
import { BLOG_COVER_BY_TOPIC, DOCTOR_PORTRAIT_PRIMARY, resolveSafeImageUrl } from '../assets/media';
import { SafeImage } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  CinematicImageReveal,
  ChampagneRule,
} from '../components/common/LuxuryMotion';
import { Calendar, Clock, ArrowLeft, User, ShieldAlert } from 'lucide-react';

interface BlogPostProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const BlogPost: React.FC<BlogPostProps> = ({ slug, onNavigate }) => {
  const { blogs, doctorProfile } = useCMS();
  const post = blogs.find((b) => b.slug === slug) || blogs[0];

  if (!post) {
    return (
      <div className="pt-32 pb-20 max-w-3xl mx-auto px-5 text-center space-y-4">
        <h2 className="font-heading text-3xl font-bold tracking-[-0.028em] text-[#071D25]">Article Not Found</h2>
        <button
          type="button"
          onClick={() => onNavigate('/blog')}
          className="btn-slide-dark px-6 py-3 bg-[#071D25] text-[#F7F8F5] text-[12px] font-semibold uppercase tracking-[0.14em]"
        >
          Back to Journal
        </button>
      </div>
    );
  }

  const authorPhoto = resolveSafeImageUrl(
    doctorProfile.photos?.author || doctorProfile.photos?.hero,
    DOCTOR_PORTRAIT_PRIMARY
  );

  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25]">
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10 space-y-5">
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="link-underline inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#C8AD7F] hover:text-[#F7F8F5] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </button>

          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#B7E9DC]">
            {post.category}
          </p>

          <MaskedTextReveal
            as="h1"
            triggerOnScroll={false}
            className="font-heading text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold tracking-[-0.028em] text-[#F7F8F5] leading-[1.08]"
          >
            {post.title}
          </MaskedTextReveal>

          <div className="flex flex-wrap items-center gap-5 text-[12.5px] text-[#B7E9DC]/85 pt-4 border-t border-[#F7F8F5]/14">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#C8AD7F]" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Calendar className="w-3.5 h-3.5 text-[#C8AD7F]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C8AD7F]" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-5 sm:px-8 -mt-6 relative z-20">
        <div className="bg-[#F7F8F5] border border-[#071D25]/12 border-t-2 border-t-[#C8AD7F] p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_-34px_rgba(6,28,36,0.2)] space-y-8">
          <CinematicImageReveal className="aspect-[16/9] w-full bg-[#ECEFE9] overflow-hidden">
            <SafeImage
              src={resolveSafeImageUrl(post.coverImage, BLOG_COVER_BY_TOPIC[0])}
              fallbackSrc={BLOG_COVER_BY_TOPIC[0]}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </CinematicImageReveal>

          <div className="text-[16px] text-[#1D2E34] leading-[1.85] space-y-4 whitespace-pre-line font-normal max-w-[68ch]">
            {post.content}
          </div>

          <ChampagneRule />

          <div className="flex flex-wrap items-center gap-3 text-[12px]">
            <span className="font-bold uppercase tracking-[0.16em] text-[#071D25] mr-1">
              Topics:
            </span>
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[#008F83] font-semibold border-b border-[#008F83]/30 pb-0.5"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="p-5 bg-[#ECEFE9] flex items-start gap-3 text-[13px] text-[#3B4C51]">
            <ShieldAlert className="w-4 h-4 text-[#008F83] shrink-0 mt-0.5" />
            <p>
              <strong className="text-[#071D25]">Medical Disclaimer:</strong> This article is authored
              for patient education and does not replace personal clinical consultation, laboratory
              evaluation, or medical advice.
            </p>
          </div>

          <div className="p-6 sm:p-7 bg-[#071D25] text-[#F7F8F5] border-t-2 border-t-[#C8AD7F] flex flex-col sm:flex-row items-center gap-5">
            <img
              src={authorPhoto}
              alt={doctorProfile.name}
              referrerPolicy="no-referrer"
              className="w-16 h-16 object-cover object-top border border-[#C8AD7F]/60 shrink-0"
            />
            <div className="space-y-1 text-center sm:text-left">
              <div className="font-heading text-[22px] font-bold tracking-[-0.028em] text-[#F7F8F5]">
                {doctorProfile.name}
              </div>
              <div className="text-[12px] font-semibold text-[#C8AD7F]">
                {doctorProfile.qualifications} · {doctorProfile.hospital}
              </div>
              <p className="text-[13px] text-[#B7E9DC]/85 mt-1">
                Consultant in Gastroenterology, Hepatology &amp; Advanced Endoscopy at Livasa Hospital, Mohali.
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
