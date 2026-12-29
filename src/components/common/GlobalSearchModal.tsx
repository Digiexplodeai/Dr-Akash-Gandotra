import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCMS } from '../../context/CMSContext';
import { LUXURY_EASE } from './MotionPrimitives';
import { Search, X, ArrowRight, Activity, Stethoscope, FileText, HelpCircle, BookOpen } from 'lucide-react';

interface GlobalSearchModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  onNavigate: (path: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const { isSearchOpen, setIsSearchOpen, conditions, procedures, services, blogs, faqs } = useCMS();
  const [query, setQuery] = useState('');

  const modalOpen = typeof isOpen === 'boolean' ? isOpen : isSearchOpen;
  const closeModal = () => {
    if (onClose) onClose();
    setIsSearchOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalOpen) {
        closeModal();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modalOpen) closeModal();
        else setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const results: {
      type: 'Condition' | 'Procedure' | 'Service' | 'Article' | 'FAQ';
      title: string;
      subtitle: string;
      path: string;
    }[] = [];

    conditions.forEach((c) => {
      if (c.title.toLowerCase().includes(q) || c.shortDesc.toLowerCase().includes(q)) {
        results.push({ type: 'Condition', title: c.title, subtitle: c.shortDesc, path: '/conditions' });
      }
    });

    procedures.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q)) {
        results.push({
          type: 'Procedure',
          title: p.title,
          subtitle: p.shortDesc,
          path: p.id === 'ercp' || p.id === 'eus' ? '/ercp-eus' : '/endoscopy',
        });
      }
    });

    services.forEach((s) => {
      if (s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)) {
        results.push({ type: 'Service', title: s.title, subtitle: s.subtitle, path: '/services' });
      }
    });

    blogs.forEach((b) => {
      if (b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q)) {
        results.push({ type: 'Article', title: b.title, subtitle: b.excerpt, path: `/blog/${b.slug}` });
      }
    });

    faqs.forEach((f) => {
      if (f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)) {
        results.push({ type: 'FAQ', title: f.question, subtitle: f.answer.slice(0, 88) + '...', path: '/faqs' });
      }
    });

    if ('privacy policy'.includes(q) || 'privacy'.includes(q) || 'data'.includes(q)) {
      results.push({
        type: 'Service',
        title: 'Privacy Policy',
        subtitle: 'Digital privacy notice, appointment enquiry handling, and patient data safeguards',
        path: '/privacy-policy',
      });
    }

    if ('weight'.includes(q) || 'esg'.includes(q) || 'sleeve'.includes(q) || 'obesity'.includes(q)) {
      results.push({
        type: 'Procedure',
        title: 'Endoscopic Weight Management',
        subtitle: 'Non-surgical endoscopic sleeve gastroplasty consultation and metabolic care',
        path: '/services',
      });
    }

    return results.slice(0, 8);
  }, [query, conditions, procedures, services, blogs, faqs]);

  const handleSelect = (path: string) => {
    closeModal();
    setQuery('');
    onNavigate(path);
  };

  const quickTopics = [
    'Fatty Liver',
    'ERCP',
    'Acidity & GERD',
    'Liver Cirrhosis',
    'Endoscopy',
    'EUS',
    'Weight Management',
    'Book Appointment',
  ];

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeModal}
          className="fixed inset-0 z-[90] flex items-start justify-center pt-20 sm:pt-24 px-4 bg-[#071D25]/65 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#F7F8F5] border border-[#071D25]/12 rounded-3xl shadow-[0_36px_90px_-20px_rgba(8,28,44,0.45)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#071D25]/10 bg-white/70">
              <Search className="w-5 h-5 text-[#008F83] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search conditions, procedures, liver care, articles, FAQs..."
                autoFocus
                className="w-full bg-transparent text-[#071D25] placeholder-[#4A5A67]/70 text-[15px] focus:outline-none"
              />
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close search"
                className="p-1.5 rounded-full text-[#4A5A67] hover:text-[#071D25] hover:bg-[#071D25]/8 transition-colors"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {!query && (
              <div className="p-6">
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#008F83] mb-3.5">
                  Frequently Searched Topics
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickTopics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        if (topic === 'Book Appointment') handleSelect('/appointment');
                        else setQuery(topic);
                      }}
                      className="px-3.5 py-2 rounded-full bg-white hover:bg-[#071D25] hover:text-[#F7F8F5] text-[12.5px] font-semibold text-[#071D25] border border-[#071D25]/10 transition-colors"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {query && (
              <div className="max-h-[380px] overflow-y-auto p-3 space-y-1">
                {searchResults.length > 0 ? (
                  searchResults.map((res, i) => (
                    <button
                      key={`${res.path}-${i}`}
                      type="button"
                      onClick={() => handleSelect(res.path)}
                      className="w-full text-left p-3.5 rounded-2xl hover:bg-[#ECEFE9] transition-colors flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-[#071D25]/6 text-[#008F83] group-hover:bg-[#071D25] group-hover:text-[#C8AD7F] transition-colors flex items-center justify-center shrink-0 mt-0.5">
                          {res.type === 'Condition' && <Activity className="w-4 h-4" />}
                          {res.type === 'Procedure' && <Stethoscope className="w-4 h-4" />}
                          {res.type === 'Service' && <BookOpen className="w-4 h-4" />}
                          {res.type === 'Article' && <FileText className="w-4 h-4" />}
                          {res.type === 'FAQ' && <HelpCircle className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-heading font-bold text-[14px] text-[#071D25]">
                              {res.title}
                            </span>
                            <span className="text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[#008F83]">
                              · {res.type}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[#4A5A67] line-clamp-1 mt-0.5">
                            {res.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#071D25]/35 group-hover:text-[#008F83] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  ))
                ) : (
                  <div className="p-8 text-center text-[#4A5A67] text-[14px]">
                    No matching clinical topics found for &ldquo;<span className="text-[#071D25] font-semibold">{query}</span>&rdquo;.
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => handleSelect('/contact')}
                        className="text-[13px] font-semibold text-[#008F83] underline underline-offset-4 hover:text-[#071D25]"
                      >
                        Contact Livasa Hospital OPD for enquiries
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="px-5 py-3 bg-[#ECEFE9]/80 border-t border-[#071D25]/8 flex items-center justify-between text-[11px] text-[#4A5A67]">
              <span>Dr. Akash Gandotra · Clinical Search</span>
              <span className="font-medium tracking-wider uppercase">ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
