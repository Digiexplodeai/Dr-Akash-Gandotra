import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { LUXURY_EASE } from './MotionPrimitives';

export interface CustomSelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  label: string;
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  variant?: 'underline' | 'boxed';
  required?: boolean;
}

/**
 * Keyboard-accessible custom animated dropdown (listbox) replacing native <select>.
 * Supports ArrowUp, ArrowDown, Home, End, Enter, Space, Escape, and outside click.
 */
export const CustomSelect: React.FC<CustomSelectProps> = ({
  id,
  label,
  value,
  options,
  onChange,
  variant = 'underline',
  required = false,
}) => {
  const generatedId = useId();
  const controlId = id || generatedId;
  const listboxId = `${controlId}-listbox`;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const [open, setOpen] = useState(false);
  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );
  const [activeIndex, setActiveIndex] = useState(selectedIndex);

  useEffect(() => {
    setActiveIndex(selectedIndex);
  }, [selectedIndex, open]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setActiveIndex((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (e.key === 'Home' && open) {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End' && open) {
      e.preventDefault();
      setActiveIndex(options.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (open) {
        const chosen = options[activeIndex];
        if (chosen) onChange(chosen.value);
        setOpen(false);
      } else {
        setOpen(true);
      }
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === 'Tab' && open) {
      setOpen(false);
    }
  };

  const selectedLabel = options[selectedIndex]?.label || value;

  return (
    <div ref={containerRef} className={`relative ${variant === 'underline' ? 'editorial-field pt-3' : ''}`}>
      {variant === 'underline' ? (
        <label
          htmlFor={controlId}
          className="pointer-events-none origin-left absolute left-0 top-5 text-[13px] font-medium text-[#008F83] -translate-y-[1.2rem] scale-[0.84]"
        >
          {label}
          {required ? ' *' : ''}
        </label>
      ) : (
        <label
          htmlFor={controlId}
          className="block text-[11px] font-bold text-[#071D25] uppercase tracking-[0.16em] mb-2"
        >
          {label}
          {required ? ' *' : ''}
        </label>
      )}

      <button
        ref={buttonRef}
        id={controlId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={handleKeyDown}
        className={
          variant === 'underline'
            ? 'w-full bg-transparent border-b border-[#071D25]/22 px-0 py-2.5 text-left text-[13.5px] font-medium text-[#071D25] flex items-center justify-between gap-2 focus:outline-none focus:border-[#008F83]'
            : `w-full px-4 py-3 rounded-xl bg-[#F7F8F5] border text-left text-[14px] font-medium text-[#071D25] flex items-center justify-between gap-2 focus:outline-none transition-colors ${
                open ? 'border-[#008F83]' : 'border-[#071D25]/14 hover:border-[#008F83]/60'
              }`
        }
      >
        <span className="truncate">{selectedLabel}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#008F83] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -4, scaleY: 0.96 }}
            transition={{ duration: 0.18, ease: LUXURY_EASE }}
            style={{ transformOrigin: 'top center' }}
            className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl bg-[#F7F8F5] border border-[#071D25]/12 shadow-[0_24px_56px_-20px_rgba(7,29,37,0.28)] max-h-60 overflow-y-auto py-1.5"
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === activeIndex;
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    buttonRef.current?.focus();
                  }}
                  className={`mx-1.5 rounded-xl px-3.5 py-2.5 text-[13px] cursor-pointer flex items-center justify-between gap-2 transition-colors ${
                    isHighlighted
                      ? 'bg-[#071D25] text-[#F7F8F5]'
                      : isSelected
                      ? 'bg-[#ECEFE9] text-[#071D25] font-semibold'
                      : 'text-[#071D25]/88 hover:bg-[#ECEFE9]'
                  }`}
                >
                  <span className="leading-snug">{opt.label}</span>
                  {isSelected && (
                    <Check
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isHighlighted ? 'text-[#B7E9DC]' : 'text-[#008F83]'
                      }`}
                    />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
