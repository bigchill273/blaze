import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { PageRoute } from '../utils/menuUtils';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    }

    function handlePointerDown(e: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  function handleNavClick(page: PageRoute, sectionId?: string) {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  }

  const navItems: { label: string; page: PageRoute; sectionId?: string; isActive: boolean }[] = [
    { label: 'Home', page: 'home', sectionId: 'home', isActive: currentPage === 'home' },
    { label: 'Specials', page: 'home', sectionId: 'specials', isActive: false },
    { label: 'About', page: 'home', sectionId: 'about', isActive: false },
    { label: 'Visit', page: 'home', sectionId: 'visit', isActive: false },
    { label: 'Menu', page: 'menu', isActive: currentPage === 'menu' },
  ];

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-[#141618]/95 backdrop-blur-md border-b border-white/10 text-white"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home', 'home');
          }}
          className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0441F] rounded-lg py-1"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M14.5 2.5C14.5 2.5 21 8.2 21 15.2C21 19.6 17.8 23.5 13.5 23.5C9.2 23.5 6 19.8 6 15.5C6 12.2 7.8 9.6 9.3 8.2C9.1 10.6 10.4 12.1 11.7 12.4C11.1 8.8 14.5 2.5 14.5 2.5Z"
              fill="#E0441F"
            />
            <path
              d="M13.8 11.8C13.8 11.8 17 14.6 17 18.1C17 20.5 15.2 22.3 13.2 22.3C11.2 22.3 9.7 20.5 9.7 18.2C9.7 16.5 10.7 15.1 11.5 14.4C11.4 15.6 12.1 16.3 12.7 16.5C12.4 14.7 13.8 11.8 13.8 11.8Z"
              fill="#F0B443"
            />
          </svg>
          <span className="font-[family-name:var(--font-display)] text-lg md:text-xl font-semibold tracking-tight">
            Blaze Addis
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8BEB9]"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.page === 'menu' ? '#menu-page' : `#${item.sectionId ?? 'home'}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.page, item.sectionId);
              }}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#E0441F] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0441F] rounded-sm ${
                item.isActive
                  ? 'text-white after:w-full font-semibold'
                  : 'hover:text-white after:w-0 hover:after:w-full'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              handleNavClick(
                currentPage === 'menu' ? 'home' : 'menu',
                currentPage === 'menu' ? 'visit' : undefined
              )
            }
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E0441F] hover:bg-[#C63817] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#141618]"
          >
            <span>{currentPage === 'menu' ? 'Visit & Hours' : 'Explore Menu'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer — Absolutely positioned overlay so page content stays stationary */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden absolute top-full left-0 right-0 z-50 border-t border-b border-white/15 bg-[#141618] shadow-2xl px-4 py-4 space-y-1"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.page === 'menu' ? '#menu-page' : `#${item.sectionId ?? 'home'}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.page, item.sectionId);
                }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  item.isActive
                    ? 'bg-[#E0441F] text-white'
                    : 'text-[#D4D8D5] hover:bg-white/10'
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 opacity-70" aria-hidden="true" />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
