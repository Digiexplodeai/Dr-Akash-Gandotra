import React from 'react';
import { Home, Stethoscope, Calendar, MapPin } from 'lucide-react';

interface MobileStickyCTAProps {
  currentPath?: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Treatments', path: '/services', icon: Stethoscope },
  { label: 'Book', path: '/appointment', icon: Calendar, highlight: true },
  { label: 'Contact', path: '/contact', icon: MapPin },
];

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({
  currentPath = '/',
  onNavigate,
}) => {
  const isItemActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    if (path === '/services') {
      return ['/services', '/gastroenterology', '/hepatology', '/endoscopy', '/ercp-eus', '/conditions'].includes(
        currentPath
      );
    }
    return currentPath === path;
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#071D25]/94 backdrop-blur-xl border-t border-[#B7E9DC]/15 px-2 pt-1.5 pb-safe shadow-[0_-12px_32px_-12px_rgba(8,28,44,0.45)]"
    >
      <div className="grid grid-cols-4 items-center max-w-md mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isItemActive(item.path);

          return (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate(item.path)}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[46px] rounded-xl transition-colors ${
                item.highlight
                  ? active
                    ? 'text-[#C8AD7F]'
                    : 'text-[#F7F8F5]'
                  : active
                  ? 'text-[#B7E9DC]'
                  : 'text-[#F7F8F5]/62 hover:text-[#F7F8F5]'
              }`}
            >
              <span
                className={`flex items-center justify-center transition-all ${
                  item.highlight
                    ? 'w-9 h-7 rounded-full bg-[#008F83] text-[#F7F8F5] shadow-[0_6px_14px_-6px_rgba(0,127,128,0.8)]'
                    : ''
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={active || item.highlight ? 2.2 : 1.75} />
              </span>
              <span className="text-[10.5px] font-semibold tracking-wide leading-tight">
                {item.label}
              </span>
              {active && !item.highlight && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 w-6 h-[2px] rounded-full bg-[#C8AD7F]"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
