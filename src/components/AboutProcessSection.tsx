import React from 'react';
import { ShieldCheck, Zap, Code2, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/klipsolData';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Zap,
    title: 'Startup Velocity, Enterprise Rigor',
    text: 'Rapid iterations and weekly playable builds without sacrificing clean code or long-term scalability.',
  },
  {
    icon: Code2,
    title: 'Full-Stack & Cross-Platform Depth',
    text: 'One cohesive partner for landing pages, responsive web platforms, mobile apps, desktop tools, and cloud APIs.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Performance First',
    text: 'Engineered from day one with accessibility, Core Web Vitals speed, encrypted data flows, and dependable uptime.',
  },
];

export const AboutProcessSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Tagline + Why Klipsol */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-4">
              Innovating the Future
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2249] leading-tight mb-4">
              Engineering Digital Products Built to Scale With You
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed mb-6">
              At <strong className="text-[#0B2249] font-semibold">Klipsol Technologies</strong>, we
              bridge strategy, modern UI/UX design, and dependable software engineering. Whether
              you are launching your first product or modernizing internal operations, our mission
              is simple: <em className="not-italic font-semibold text-[#0284C7]">Innovating the Future</em>{' '}
              through software people love to use.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0284C7] hover:text-[#0B2249] transition-colors"
            >
              Partner with our team
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#06B6D4] to-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B2249] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Horizontal Workflow */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7]">
              How We Work
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2249] mt-2">
              Our 4-Step Delivery Process
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 relative">
            {PROCESS_STEPS.map((item, idx) => (
              <div key={item.step} className="relative flex flex-col">
                <div className="flex items-center gap-3 mb-3.5">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#06B6D4] via-[#0284C7] to-[#2563EB] text-white font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-sm flex items-center justify-center shadow-sm shrink-0">
                    {item.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <div
                      className="hidden lg:flex flex-1 items-center"
                      aria-hidden="true"
                    >
                      <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400/70 to-slate-200" />
                      <ArrowRight className="w-4 h-4 text-cyan-500 -ml-1 shrink-0" />
                    </div>
                  )}
                </div>
                <h4 className="text-lg font-bold text-[#0B2249] mb-1.5">{item.title}</h4>
                <p className="text-sm text-[#64748B] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
