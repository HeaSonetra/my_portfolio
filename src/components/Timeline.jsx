import { useState, useEffect } from 'react';
import { Briefcase, GraduationCap, MapPin, Calendar, Award, X } from 'lucide-react';

export default function Timeline({ t }) {
  const [filter, setFilter] = useState('all');
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  const filteredItems = t.timeline.items.filter((item) =>
    filter === 'all' ? true : item.type === filter
  );

  return (
    <section
      id="experience"
      className="border-b border-slate-200/70 bg-white py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Filter Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold tracking-widest text-[#0284C7] uppercase dark:text-sky-400">
              {t.timeline.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
              {t.timeline.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base dark:text-slate-300">
              {t.timeline.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Timeline filter"
            className="inline-flex self-start rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {[
              { key: 'all', label: t.timeline.filters.all },
              { key: 'work', label: t.timeline.filters.work },
              { key: 'education', label: t.timeline.filters.education },
            ].map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#0F172A] text-white shadow-xs dark:bg-[#0284C7]'
                      : 'text-[#334155] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-gradient-to-b from-[#0284C7] via-slate-300 to-slate-200 sm:left-4 dark:via-slate-700 dark:to-slate-800"
          />

          <div className="space-y-8">
            {filteredItems.map((item) => {
              const isWork = item.type === 'work';
              const Icon = isWork ? Briefcase : GraduationCap;

              return (
                <article key={item.id} className="relative">
                  {/* Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white shadow-sm sm:-left-10 sm:h-9 sm:w-9 dark:border-[#0F172A] ${
                      isWork
                        ? 'bg-[#0284C7] text-white'
                        : 'bg-[#0F172A] text-sky-300 dark:bg-slate-700 dark:text-sky-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>

                  {/* Card */}
                  <div
                    className={`rounded-2xl border p-6 shadow-xs transition-all duration-200 hover:shadow-md ${
                      isWork
                        ? 'border-slate-200 bg-white hover:border-[#0284C7]/45 dark:border-slate-800 dark:bg-slate-900/85'
                        : 'border-slate-200/90 bg-slate-50/85 hover:border-slate-400/60 dark:border-slate-800 dark:bg-slate-900/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                              isWork
                                ? 'bg-[#0284C7]/12 text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300'
                                : 'bg-[#0F172A]/10 text-[#0F172A] dark:bg-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {isWork
                              ? t.timeline.typeLabels.work
                              : t.timeline.typeLabels.education}
                          </span>
                          {item.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              {item.period}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-extrabold text-[#0F172A] sm:text-xl dark:text-white">
                          {item.role}
                        </h3>
                        <div className="mt-1 text-sm font-bold text-[#0284C7] dark:text-sky-400">
                          {item.organization}
                        </div>
                      </div>

                      <div className="flex flex-col items-start gap-1 text-xs font-semibold text-[#334155] sm:items-end dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#0284C7] dark:text-sky-400" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#334155] dark:text-slate-300">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7] dark:bg-sky-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {item.certificates?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {item.certificates.map((cert) => (
                          <button
                            key={cert.certId}
                            type="button"
                            onClick={() => setActiveCert(cert)}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#0284C7]/35 bg-[#0284C7]/8 px-3.5 py-2 text-xs font-bold text-[#0284C7] transition-all hover:bg-[#0284C7] hover:text-white dark:border-sky-400/35 dark:bg-sky-500/12 dark:text-sky-300 dark:hover:bg-sky-500 dark:hover:text-white"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>{cert.label}</span>
                            <span className="opacity-75">({t.timeline.viewCertBtn})</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {item.tags?.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#334155] dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
      {/* Certificate Preview Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setActiveCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-sm animate-fade-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3
                  id="cert-modal-title"
                  className="text-base font-extrabold text-[#0F172A] sm:text-lg dark:text-white"
                >
                  {activeCert.label}
                </h3>
                <p className="text-xs font-semibold text-[#0284C7] dark:text-sky-400">
                  Certificate ID: {activeCert.certId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label={t.timeline.certCloseBtn}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
              <img
                src={activeCert.image}
                alt={`${activeCert.label} (${activeCert.certId})`}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#334155] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {t.timeline.certCloseBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
