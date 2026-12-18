import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { goToSection } from '@/utils/smoothScroll';
import { useHashRoute } from '@/hooks/useHashRoute';
import { ThemeToggle } from '@/components/ThemeToggle';

const navLinks = [
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
];

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const route = useHashRoute();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) setIsMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    // The observed sections only exist on the home view, and React remounts them
    // as fresh nodes after a round-trip to a detail page — so re-attach per route.
    if (route.name !== 'home') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [route]);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    goToSection(href);
    setIsMobileMenuOpen(false);
  }, []);

  const scrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (window.location.hash) window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        aria-label="Main navigation"
        className="site-header fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md"
      >
        <div className="frame md:border-transparent">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a href="#" onClick={scrollTop} className="flex items-center gap-2.5 text-foreground" aria-label="Back to top">
            <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-foreground text-background font-pixel text-[13px]">
              CC
            </span>
            <span className="text-lg font-medium">Chikwanda Chisha</span>
          </a>

          <nav className="hidden lg:flex flex-1 items-center gap-7 pl-10" aria-label="Sections">
            {navLinks.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={active ? 'true' : undefined}
                  className={`text-[15px] transition-colors ${
                    active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="btn btn-md btn-primary hidden sm:inline-flex"
            >
              Contact me
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden btn btn-sm btn-neutral btn-icon-only"
            >
              {isMobileMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Navigation menu"
            className="fixed inset-0 z-40 bg-background lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="page-gutter flex h-full flex-col px-5 pt-24 pb-8">
              {[...navLinks, { name: 'Contact', href: '#contact' }].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="border-b border-border py-4 text-2xl font-medium text-foreground transition-colors hover:text-accent"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
