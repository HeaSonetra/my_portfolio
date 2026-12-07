import { Code2, BookOpenCheck, Check, MapPin, Award, Globe2 } from 'lucide-react';

export default function About({ t }) {
  return (
    <section
      id="about"
      className="border-b border-slate-200/70 bg-slate-50/70 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold tracking-widest text-[#0284C7] uppercase dark:text-sky-400">
            {t.about.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
            {t.about.heading}
          </h2>
          <p className="mt-3 text-base font-semibold text-[#334155] sm:text-lg dark:text-slate-300">
            {t.about.lead}
          </p>
        </div>

        {/* Main Dual-Career Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Narrative & Quick Info */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base dark:text-slate-300">
              {t.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400" />
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase dark:text-slate-400">
                      {t.about.quickInfo.locationLabel}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[#0F172A] dark:text-white">
                      {t.about.quickInfo.locationValue}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400" />
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase dark:text-slate-400">
                      {t.about.quickInfo.educationLabel}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[#0F172A] dark:text-white">
                      {t.about.quickInfo.educationValue}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400" />
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase dark:text-slate-400">
                      {t.about.quickInfo.languagesLabel}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[#0F172A] dark:text-white">
                      {t.about.quickInfo.languagesValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Two Dual-Career Pillar Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {t.about.pillars.map((pillar) => {
              const isEngineering = pillar.id === 'engineering';
              const Icon = isEngineering ? Code2 : BookOpenCheck;

              return (
                <article
                  key={pillar.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-sky-500/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                          isEngineering
                            ? 'bg-[#0284C7]/12 text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-400'
                            : 'bg-[#0F172A]/8 text-[#0F172A] dark:bg-slate-800 dark:text-sky-300'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-[#334155] dark:bg-slate-800 dark:text-slate-300">
                        {pillar.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-extrabold text-[#0F172A] dark:text-white">
                      {pillar.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#334155] dark:text-slate-300">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                    {pillar.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs font-semibold text-[#334155] sm:text-sm dark:text-slate-200"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
