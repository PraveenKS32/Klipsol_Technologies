import React from 'react';
import {
  LayoutTemplate,
  Globe,
  Smartphone,
  Monitor,
  CloudCog,
  Sparkles,
  Check,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/klipsolData';

const ServiceIcon: React.FC<{ name: ServiceItem['iconName'] }> = ({ name }) => {
  const iconProps = {
    className: 'w-7 h-7',
    strokeWidth: 1.85,
    style: { stroke: 'url(#klipsol-service-icon-grad)' },
  };

  switch (name) {
    case 'layout':
      return <LayoutTemplate {...iconProps} />;
    case 'globe':
      return <Globe {...iconProps} />;
    case 'smartphone':
      return <Smartphone {...iconProps} />;
    case 'monitor':
      return <Monitor {...iconProps} />;
    case 'cloud':
      return <CloudCog {...iconProps} />;
    case 'sparkles':
      return <Sparkles {...iconProps} />;
  }
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
      {/* Shared SVG linearGradient definition for Lucide service icons */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <linearGradient id="klipsol-service-icon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="50%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-2.5">
            What We Deliver
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2249] mb-4">
            Our Services
          </h2>
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
            End-to-end engineering across web, mobile, desktop, and cloud — crafted with clean
            architecture and measurable business impact.
          </p>
        </div>

        {/* 3-column Responsive Card Grid matching Image 2 card aesthetic */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white border border-[#E2E8F0] rounded-xl p-7 shadow-sm hover:shadow-md hover:border-cyan-500/40 transition-all duration-200 flex flex-col"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-50 via-sky-50 to-blue-50 border border-sky-100 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                <ServiceIcon name={service.iconName} />
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#0B2249] mb-2.5 group-hover:text-[#0284C7] transition-colors">
                {service.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed mb-5 flex-1">
                {service.description}
              </p>

              <ul className="pt-4 border-t border-slate-100 space-y-2">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-[#0B2249]/85 font-medium">
                    <Check className="w-4 h-4 text-[#06B6D4] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
