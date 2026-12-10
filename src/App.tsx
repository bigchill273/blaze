import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutAndCatering } from './components/AboutAndCatering';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuPage } from './components/MenuPage';
import { SpecialMenuPreview } from './components/SpecialMenuPreview';
import { VisitSection } from './components/VisitSection';
import {
  buildPathForPage,
  resolvePageFromPath,
  type PageRoute,
} from './utils/menuUtils';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const baseUrl = import.meta.env.BASE_URL || '/';

  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    resolvePageFromPath(window.location.pathname, baseUrl)
  );
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolvePageFromPath(window.location.pathname, baseUrl));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [baseUrl]);

  useEffect(() => {
    if (currentPage === 'home' && pendingSectionId) {
      const timer = window.setTimeout(() => {
        if (pendingSectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(pendingSectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
        setPendingSectionId(null);
      }, 280);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [currentPage, pendingSectionId]);

  const handleNavigate = useCallback(
    (page: PageRoute, sectionId?: string) => {
      const targetPath = buildPathForPage(page, baseUrl);
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }

      if (page !== currentPage) {
        setCurrentPage(page);
        if (page === 'home' && sectionId) {
          setPendingSectionId(sectionId);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (page === 'home' && sectionId) {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [baseUrl, currentPage]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141618]">
        <Header currentPage={currentPage} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {currentPage === 'home' ? (
              <motion.div
                key="page-home"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                <HeroSection
                  onOpenMenuPage={() => handleNavigate('menu')}
                  onScrollToVisit={() => handleNavigate('home', 'visit')}
                />
                <AboutAndCatering />
                <SpecialMenuPreview onOpenMenuPage={() => handleNavigate('menu')} />
                <VisitSection />
              </motion.div>
            ) : (
              <motion.div
                key="page-menu"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                <MenuPage
                  onBackHome={() => handleNavigate('home', 'home')}
                  onGoToVisit={() => handleNavigate('home', 'visit')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
