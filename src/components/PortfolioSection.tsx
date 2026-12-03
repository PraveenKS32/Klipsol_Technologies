import React from 'react';
import { ArrowUpRight, TrendingUp, CalendarCheck2, PackageCheck } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/klipsolData';

const ProjectMockup: React.FC<{ type: PortfolioProject['mockupType'] }> = ({ type }) => {
  if (type === 'saas') {
    return (
      <div className="relative h-48 w-full bg-gradient-to-br from-[#0B2249] via-[#102E61] to-[#0284C7] p-4 flex flex-col justify-between overflow-hidden">
        {/* Browser chrome bar */}
        <div className="bg-white/95 rounded-lg shadow-lg p-3 h-full flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div className="h-2 w-24 rounded-full bg-slate-100" />
            <div className="h-4 w-12 rounded bg-gradient-to-r from-[#06B6D4] to-[#2563EB]" />
          </div>
          <div className="grid grid-cols-12 gap-2.5 items-center my-auto pt-1">
            <div className="col-span-7 space-y-1.5">
              <div className="h-2 w-16 rounded bg-cyan-500/25" />
              <div className="h-3 w-full rounded bg-[#0B2249]" />
              <div className="h-3 w-4/5 rounded bg-[#0B2249]/80" />
              <div className="h-2 w-11/12 rounded bg-slate-200" />
              <div className="pt-1 flex gap-1.5">
                <div className="h-5 w-16 rounded bg-gradient-to-r from-[#06B6D4] to-[#0284C7]" />
                <div className="h-5 w-14 rounded border border-slate-200" />
              </div>
            </div>
            <div className="col-span-5 bg-slate-50 border border-slate-200/80 rounded-md p-2 space-y-1.5">
              <div className="flex items-center justify-between">
                <TrendingUp className="w-3.5 h-3.5 text-[#0284C7]" />
                <span className="text-[9px] font-bold text-emerald-600">+44%</span>
              </div>
              <div className="flex items-end gap-1 h-12 pt-1">
                <div className="flex-1 bg-cyan-200 rounded-t h-5" />
                <div className="flex-1 bg-cyan-300 rounded-t h-7" />
                <div className="flex-1 bg-sky-400 rounded-t h-9" />
                <div className="flex-1 bg-[#0284C7] rounded-t h-12" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'mobile') {
    return (
      <div className="relative h-48 w-full bg-gradient-to-br from-[#06B6D4] via-[#0284C7] to-[#0B2249] p-4 flex items-center justify-center gap-3 overflow-hidden">
        {/* Phone 1 */}
        <div className="w-28 h-40 bg-white rounded-2xl border-[3px] border-[#0B2249] shadow-xl p-2.5 flex flex-col justify-between translate-y-2">
          <div className="w-8 h-1 bg-slate-200 rounded-full mx-auto" />
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-lg bg-cyan-100 flex items-center justify-center">
                <CalendarCheck2 className="w-3.5 h-3.5 text-[#0284C7]" />
              </div>
              <div className="space-y-1 flex-1">
                <div className="h-2 w-full rounded bg-[#0B2249]" />
                <div className="h-1.5 w-2/3 rounded bg-slate-300" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1 pt-1">
              <div className="h-5 rounded bg-slate-100" />
              <div className="h-5 rounded bg-gradient-to-r from-[#06B6D4] to-[#0284C7]" />
              <div className="h-5 rounded bg-slate-100" />
            </div>
            <div className="h-8 rounded-lg bg-slate-50 border border-slate-200/80 p-1.5">
              <div className="h-1.5 w-12 rounded bg-[#0B2249]/70 mb-1" />
              <div className="h-1.5 w-16 rounded bg-cyan-500/50" />
            </div>
          </div>
          <div className="h-5 rounded-md bg-[#0B2249] w-full" />
        </div>

        {/* Phone 2 */}
        <div className="w-28 h-40 bg-[#0B2249] rounded-2xl border-[3px] border-cyan-300/40 shadow-xl p-2.5 flex flex-col justify-between -translate-y-1">
          <div className="w-8 h-1 bg-white/20 rounded-full mx-auto" />
          <div className="space-y-2">
            <div className="h-2 w-14 rounded bg-[#22D3EE]" />
            <div className="h-10 rounded-lg bg-white/10 border border-white/15 p-1.5 flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-cyan-400/30 shrink-0" />
              <div className="space-y-1 flex-1">
                <div className="h-1.5 w-full rounded bg-white/80" />
                <div className="h-1.5 w-2/3 rounded bg-white/40" />
              </div>
            </div>
            <div className="h-7 rounded-lg bg-white/10 border border-white/10" />
          </div>
          <div className="h-5 rounded-md bg-gradient-to-r from-[#06B6D4] to-[#2563EB] w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full bg-gradient-to-br from-slate-100 via-sky-50 to-cyan-50 p-4 flex items-center justify-center overflow-hidden">
      {/* Desktop App Window */}
      <div className="w-full h-full bg-white rounded-lg border border-slate-200 shadow-md overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-16 bg-[#0B2249] p-2.5 flex flex-col gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#06B6D4] to-[#2563EB] flex items-center justify-center">
            <PackageCheck className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="space-y-1.5 pt-2">
            <div className="h-2 w-full rounded bg-cyan-400/70" />
            <div className="h-2 w-4/5 rounded bg-white/20" />
            <div className="h-2 w-full rounded bg-white/20" />
            <div className="h-2 w-3/4 rounded bg-white/20" />
          </div>
        </div>
        {/* Main content */}
        <div className="flex-1 p-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-24 rounded bg-[#0B2249]" />
            <div className="h-4 w-14 rounded bg-cyan-50 border border-cyan-200" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded bg-slate-50 border border-slate-200/80">
              <div className="h-1.5 w-8 rounded bg-slate-300 mb-1.5" />
              <div className="h-2.5 w-10 rounded bg-[#0284C7]" />
            </div>
            <div className="p-2 rounded bg-slate-50 border border-slate-200/80">
              <div className="h-1.5 w-8 rounded bg-slate-300 mb-1.5" />
              <div className="h-2.5 w-10 rounded bg-[#0B2249]" />
            </div>
            <div className="p-2 rounded bg-slate-50 border border-slate-200/80">
              <div className="h-1.5 w-8 rounded bg-slate-300 mb-1.5" />
              <div className="h-2.5 w-10 rounded bg-emerald-500" />
            </div>
          </div>
          <div className="flex-1 rounded border border-slate-200/80 p-2 space-y-1.5">
            <div className="h-2 w-full rounded bg-slate-100" />
            <div className="h-2 w-11/12 rounded bg-slate-100" />
            <div className="h-2 w-4/5 rounded bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const PortfolioSection: React.FC = () => {
  return (
    <section id="portfolio" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-2.5">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2249] mb-4">
            Solutions in Action
          </h2>
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
            A glimpse into how we craft high-speed web launches, intuitive mobile apps, and reliable
            desktop software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
            >
              <ProjectMockup type={project.mockupType} />

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">{project.clientType}</span>
                </div>

                <h3 className="text-xl font-bold text-[#0B2249] mb-2 group-hover:text-[#0284C7] transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-[#64748B] leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-[#F8FAFC] border border-slate-200 text-xs font-medium text-[#0B2249]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-md">
                    {project.metrics}
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0B2249] hover:text-[#0284C7] transition-colors"
                  >
                    Build similar
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
