import React from 'react';
import { ArrowRight, Layers } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative w-full min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden bg-[#0B2249]"
    >
      {/* Background office collaboration & analytics monitor photograph */}
      <img
        src={`${import.meta.env.BASE_URL}images/hero-collaboration.jpg`}
        alt="Klipsol Technologies engineers collaborating around a cloud analytics dashboard"
        className="absolute inset-0 w-full h-full object-cover object-right md:object-[78%_center]"
      />

      {/* Exact left-to-right deep navy gradient overlay from design spec */}
      <div
        className="hidden md:block absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(11,34,73,0.95) 0%, rgba(11,34,73,0.82) 48%, rgba(11,34,73,0.25) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Mobile readability overlay */}
      <div
        className="md:hidden absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,34,73,0.92) 0%, rgba(11,34,73,0.86) 65%, rgba(11,34,73,0.78) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Left-aligned hero content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-['Plus_Jakarta_Sans',sans-serif] text-sm sm:text-base font-extrabold tracking-wider uppercase text-[#22D3EE] mb-3">
            KLIPSOL TECHNOLOGIES:
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-extrabold text-white leading-[1.12] tracking-tight mb-5">
            Building Scalable Web, Mobile &amp; Software Solutions
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mb-8">
            From fast single-page websites to responsive web platforms, cross-platform mobile apps,
            and custom desktop software — we turn ideas into reliable digital products.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm sm:text-base font-semibold text-white btn-brand-gradient shadow-lg"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold text-white border border-white/30 bg-white/10 hover:bg-white/15 hover:border-cyan-300/60 backdrop-blur-sm transition-all duration-200"
            >
              <Layers className="w-4 h-4 text-[#22D3EE]" />
              Explore Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
