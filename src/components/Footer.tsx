import React from 'react';
import { Linkedin, Github, Twitter, Mail } from 'lucide-react';
import { KlipsolLogo } from './KlipsolLogo';
import { NAV_LINKS, SERVICES } from '../data/klipsolData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2249] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column with Stacked Logo */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <KlipsolLogo variant="stacked" theme="dark" showTagline className="items-start text-left" />
            <p className="text-sm text-slate-300 leading-relaxed mt-5 max-w-xs">
              Modern web platforms, cross-platform mobile apps, custom desktop software, and
              cloud IT architecture engineered for forward-thinking teams.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://www.linkedin.com/in/praveen-ks32/"
                target="_blank"
                rel="noreferrer"
                aria-label="Klipsol Technologies on LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-cyan-500/25 border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#22D3EE] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/PraveenKS32"
                target="_blank"
                rel="noreferrer"
                aria-label="Klipsol Technologies on GitHub"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-cyan-500/25 border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#22D3EE] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Klipsol Technologies on X"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-cyan-500/25 border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#22D3EE] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="mailto:praveenks3299@gmail.com"
                aria-label="Email Klipsol Technologies"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-cyan-500/25 border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#22D3EE] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#22D3EE] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#22D3EE] mb-4">
              Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} Klipsol Technologies. All rights reserved.
          </p>
          <p className="text-slate-300 font-medium">
            Innovating the Future
          </p>
        </div>
      </div>
    </footer>
  );
};
