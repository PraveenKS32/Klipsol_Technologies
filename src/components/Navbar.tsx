import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { KlipsolLogo } from './KlipsolLogo';
import { NAV_LINKS } from '../data/klipsolData';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Thin 4px solid deep navy top accent bar matching mockup */}
      <div className="h-[4px] w-full bg-[#0B2249]" aria-hidden="true" />

      <nav
        aria-label="Primary Navigation"
        className={`w-full bg-white/95 backdrop-blur-md border-b transition-shadow duration-200 ${
          scrolled ? 'border-slate-200 shadow-sm' : 'border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Left: Horizontal Logo */}
            <a
              href="#top"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md py-1"
              aria-label="Klipsol Technologies Home"
            >
              <KlipsolLogo variant="horizontal" theme="light" />
            </a>

            {/* Right: Desktop Navigation Links + CTA */}
            <div className="hidden md:flex items-center gap-7 lg:gap-8">
              <ul className="flex items-center gap-6 lg:gap-7">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-[#0B2249]/85 hover:text-[#0284C7] transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold text-white btn-brand-gradient shadow-sm"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#0B2249] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-5 shadow-lg"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block px-3 py-2.5 rounded-lg text-base font-medium text-[#0B2249] hover:bg-slate-50 hover:text-[#0284C7] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white btn-brand-gradient shadow-sm"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
