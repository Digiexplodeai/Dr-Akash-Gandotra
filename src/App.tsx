import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { PremiumHeader } from './components/layout/PremiumHeader';
import { PremiumFooter } from './components/layout/PremiumFooter';
import { MobileStickyCTA } from './components/layout/MobileStickyCTA';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { ScrollProgressBar } from './components/common/MotionPrimitives';
import { PageTransition, useScrollTriggerLifecycle } from './components/common/MotionEngine';
import { AdminPortal } from './components/admin/AdminPortal';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Gastroenterology } from './pages/Gastroenterology';
import { Hepatology } from './pages/Hepatology';
import { Conditions } from './pages/Conditions';
import { Services } from './pages/Services';
import { Endoscopy } from './pages/Endoscopy';
import { ERCPEUS } from './pages/ERCPEUS';
import { LiverHealth } from './pages/LiverHealth';
import { DigestiveHealth } from './pages/DigestiveHealth';
import { PatientEducation } from './pages/PatientEducation';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Videos } from './pages/Videos';
import { Testimonials } from './pages/Testimonials';
import { Gallery } from './pages/Gallery';
import { FAQs } from './pages/FAQs';
import { Appointment } from './pages/Appointment';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';
import { PrivacyPolicy } from './pages/PrivacyPolicy';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(() => {
    return window.location.pathname === '/admin';
  });

  useScrollTriggerLifecycle(currentPath);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname || '/';
      setCurrentPath(path);
      if (path === '/admin') {
        setIsAdminOpen(true);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    if (path === '/admin') {
      window.history.pushState({}, '', '/admin');
      setIsAdminOpen(true);
      return;
    }

    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.pathname === '/admin') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
    }
  };

  const renderCurrentPage = () => {
    const pathname = currentPath.split('?')[0] || '/';
    if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '');
      return <BlogPost slug={slug} onNavigate={navigateTo} />;
    }

    switch (pathname) {
      case '/':
        return <Home onNavigate={navigateTo} />;
      case '/about':
        return <About onNavigate={navigateTo} />;
      case '/gastroenterology':
        return <Gastroenterology onNavigate={navigateTo} />;
      case '/hepatology':
        return <Hepatology onNavigate={navigateTo} />;
      case '/conditions':
        return <Conditions onNavigate={navigateTo} />;
      case '/services':
        return <Services onNavigate={navigateTo} />;
      case '/endoscopy':
        return <Endoscopy onNavigate={navigateTo} />;
      case '/ercp-eus':
        return <ERCPEUS onNavigate={navigateTo} />;
      case '/liver-health':
        return <LiverHealth onNavigate={navigateTo} />;
      case '/digestive-health':
        return <DigestiveHealth onNavigate={navigateTo} />;
      case '/patient-education':
        return <PatientEducation onNavigate={navigateTo} />;
      case '/blog':
        return <Blog onNavigate={navigateTo} />;
      case '/videos':
        return <Videos />;
      case '/testimonials':
        return <Testimonials />;
      case '/gallery':
        return <Gallery />;
      case '/faqs':
        return <FAQs onNavigate={navigateTo} />;
      case '/appointment':
        return <Appointment onNavigate={navigateTo} />;
      case '/contact':
        return <Contact />;
      case '/privacy-policy':
        return <PrivacyPolicy onNavigate={navigateTo} />;
      case '/terms':
        return <Legal initialTab="terms" onNavigate={navigateTo} />;
      case '/disclaimer':
        return <Legal initialTab="disclaimer" onNavigate={navigateTo} />;
      case '/legal':
        return <Legal onNavigate={navigateTo} />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#071D25] selection:bg-[#008F83]/20 selection:text-[#071D25]">
        <ScrollProgressBar />

        <PremiumHeader
          currentPath={currentPath}
          onNavigate={navigateTo}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />

        <main className="flex-1 w-full">
          <PageTransition routeKey={currentPath}>
            {renderCurrentPage()}
          </PageTransition>
        </main>

        <PremiumFooter
          onNavigate={navigateTo}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />

        <MobileStickyCTA currentPath={currentPath} onNavigate={navigateTo} />

        <GlobalSearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onNavigate={navigateTo}
        />

        <AdminPortal
          isOpen={isAdminOpen}
          onClose={handleCloseAdmin}
        />
      </div>
    </MotionConfig>
  );
}
