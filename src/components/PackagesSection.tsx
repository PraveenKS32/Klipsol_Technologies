import React from 'react';
import { CheckCircle2, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { PACKAGES } from '../data/klipsolData';

interface PackagesSectionProps {
  onSelectPackage: (serviceOption: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-2.5">
            Transparent Engagement Tiers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2249] mb-4">
            Service Packages
          </h2>
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
            Flexible scopes designed for startups, growing businesses, and custom software teams —
            tailored with a transparent custom quote after discovery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PACKAGES.map((pkg) => {
            const isPopular = Boolean(pkg.popular);
            return (
              <div
                key={pkg.id}
                className={`relative rounded-xl p-7 sm:p-8 flex flex-col transition-all duration-200 ${
                  isPopular
                    ? 'bg-white border-2 border-[#0284C7] shadow-md hover:shadow-lg ring-4 ring-cyan-500/10'
                    : 'bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#06B6D4] via-[#0284C7] to-[#2563EB] shadow-sm whitespace-nowrap">
                      <Sparkles className="w-3.5 h-3.5" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-extrabold text-[#0B2249]">{pkg.name}</h3>
                  <p className="text-sm font-medium text-[#64748B] mt-1">{pkg.subtitle}</p>
                </div>

                <div className="pb-6 mb-6 border-b border-slate-100">
                  <div className="text-lg sm:text-xl font-bold text-[#0B2249]">
                    {pkg.priceLabel}
                  </div>
                  <div className="inline-flex items-center gap-1.5 mt-2.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200/80 text-xs font-semibold text-[#0284C7]">
                    <Clock className="w-3.5 h-3.5" />
                    {pkg.turnaround}
                  </div>
                </div>

                <ul className="space-y-3.5 mb-8 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-[#0B2249]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  onClick={() => onSelectPackage(pkg.serviceOption)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isPopular
                      ? 'text-white btn-brand-gradient shadow-sm'
                      : 'text-[#0B2249] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#0284C7] hover:text-[#0284C7] hover:bg-sky-50/50'
                  }`}
                >
                  {pkg.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
