import {
  Smartphone,
  ServerCog,
  Sparkles,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react';

const groupIcons = {
  mobile: Smartphone,
  backend: ServerCog,
  'ui-ai': Sparkles,
  pedagogy: GraduationCap,
};

export default function Skills({ t }) {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/70 bg-white py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold tracking-widest text-[#0284C7] uppercase dark:text-sky-400">
            {t.skills.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
            {t.skills.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base dark:text-slate-300">
            {t.skills.subtitle}
          </p>
        </div>

        {/* 4 Clean Skill Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {t.skills.groups.map((group) => {
            const Icon = groupIcons[group.id] || Smartphone;

            return (
              <article
                key={group.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/50 hover:bg-white hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-sky-500/40 dark:hover:bg-slate-900"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0284C7]/12 text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-[#0F172A] dark:text-white">
                      {group.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#0284C7] dark:text-sky-400">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                  {group.items.map((skill, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#334155] dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
