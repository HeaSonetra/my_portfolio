import { useState } from 'react';
import {
  ArrowRight,
  Send,
  Smartphone,
  GraduationCap,
  MapPin,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export default function Hero({ t }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      {/* Subtle Architectural Grid & Sky Glow */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#0284C7]/12 blur-3xl dark:bg-[#0284C7]/20" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-slate-300/30 blur-3xl dark:bg-sky-900/20" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Asymmetric Content Column */}
          <div className="animate-fade-up lg:col-span-7">
            {/* Availability Pill */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0284C7]/25 bg-[#0284C7]/8 px-3.5 py-1.5 text-xs font-semibold text-[#0284C7] dark:border-sky-400/25 dark:bg-sky-500/10 dark:text-sky-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0284C7] opacity-75 dark:bg-sky-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0284C7] dark:bg-sky-400" />
              </span>
              <span>{t.hero.availability}</span>
            </div>

            {/* Dual Role Badges */}
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-bold text-white shadow-xs dark:bg-slate-800 dark:text-sky-300 dark:ring-1 dark:ring-slate-700">
                <Smartphone className="h-3.5 w-3.5 text-[#0284C7] dark:text-sky-400" />
                {t.hero.badges.dev}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100/90 px-3 py-1.5 text-xs font-bold text-[#334155] dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
                <GraduationCap className="h-3.5 w-3.5 text-[#0284C7] dark:text-sky-400" />
                {t.hero.badges.educator}
              </span>
            </div>

            {/* Name & Title */}
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.35rem] dark:text-white">
              {t.hero.name}{' '}
              <span className="mt-1 block text-xl font-bold text-[#0284C7] sm:inline sm:text-2xl lg:text-3xl dark:text-sky-400">
                ({t.hero.nativeName})
              </span>
            </h1>

            <p className="mt-3 text-lg font-bold text-[#334155] sm:text-xl dark:text-slate-200">
              {t.hero.title}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#334155] dark:text-slate-300">
              {t.hero.bio}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0284C7]/25 transition-all hover:-translate-y-0.5 hover:bg-sky-700 focus:ring-2 focus:ring-[#0284C7] focus:ring-offset-2 focus:outline-none dark:focus:ring-offset-[#0F172A]"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={t.hero.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-[#0F172A] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0284C7]/60 hover:text-[#0284C7] dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                <Send className="h-4 w-4 text-[#0284C7] dark:text-sky-400" />
                <span>{t.hero.ctaTelegram}</span>
              </a>
            </div>

            {/* Quick Stats */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-3 dark:border-slate-800">
              {t.hero.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-[#0284C7]/40 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="text-xl font-extrabold text-[#0F172A] sm:text-2xl dark:text-white">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-[#0284C7] dark:text-sky-400">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#334155] dark:text-slate-400">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Asymmetric Styled Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Decorative Frame Backdrop */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#0284C7]/25 via-sky-400/10 to-[#0F172A]/15 blur-xl dark:from-[#0284C7]/30 dark:to-indigo-500/15" />

              <div className="relative rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-xl backdrop-blur-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/90">
                {/* Top Frame Chrome */}
                <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#334155] dark:text-slate-300">
                    <Sparkles className="h-4 w-4 text-[#0284C7] dark:text-sky-400" />
                    <span>{t.hero.profileCard.roleChip}</span>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                </div>

                {/* Circular Avatar Frame */}
                <div className="relative mx-auto flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
                  {/* Outer Architectural Ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#0284C7]/35 dark:border-sky-400/35" />
                  <div className="relative h-48 w-48 overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-[#0F172A] to-[#0284C7] shadow-lg sm:h-56 sm:w-56 dark:border-slate-800">
                    {!imgError ? (
                      <img
                        src="./assets/full_profile.jpg"
                        alt={`${t.hero.name} (${t.hero.nativeName})`}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-slate-800 to-[#0284C7] text-white">
                        <span className="text-4xl font-extrabold tracking-tight">
                          HS
                        </span>
                        <span className="mt-1 text-xs font-medium text-sky-200">
                          Hea Sonetra
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Floating Verified Badge */}
                  <div className="animate-float-slow absolute -right-2 bottom-4 flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0F172A] shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400" />
                    <span>{t.hero.profileCard.verified}</span>
                  </div>
                </div>

                {/* Portrait Metadata Footer */}
                <div className="mt-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <div className="text-center">
                    <div className="text-base font-extrabold text-[#0F172A] dark:text-white">
                      {t.hero.name}
                    </div>
                    <div className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#334155] dark:text-slate-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0284C7] dark:text-sky-400" />
                      <span>{t.hero.profileCard.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
