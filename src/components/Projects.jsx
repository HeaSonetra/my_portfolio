import { useState, useEffect } from 'react';
import {
  Smartphone,
  BookOpen,
  ExternalLink,
  Layers,
  CheckCircle2,
  FolderGit2,
  ShieldAlert,
  Mail,
  ArrowRight,
  X,
  GraduationCap,
  Library,
  FileText,
  Info,
} from 'lucide-react';

const accentStyles = {
  sky: {
    gradient: 'from-[#0F172A] via-[#0c2d48] to-[#0284C7]',
    pill: 'bg-sky-400/20 text-sky-200 border-sky-300/30',
    badge: 'bg-[#0284C7]/12 text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300',
  },
  indigo: {
    gradient: 'from-[#0F172A] via-[#1e293b] to-[#2563eb]',
    pill: 'bg-blue-400/20 text-blue-200 border-blue-300/30',
    badge: 'bg-blue-500/12 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
  },
  emerald: {
    gradient: 'from-[#0F172A] via-[#0f2e2b] to-[#0284C7]',
    pill: 'bg-emerald-400/20 text-emerald-200 border-emerald-300/30',
    badge: 'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
  slate: {
    gradient: 'from-[#0F172A] via-[#1e293b] to-[#334155]',
    pill: 'bg-slate-400/20 text-slate-200 border-slate-300/30',
    badge: 'bg-slate-200 text-[#0F172A] dark:bg-slate-800 dark:text-slate-200',
  },
};

export default function Projects({ t }) {
  const [policyModal, setPolicyModal] = useState(null);
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const [otherResourcesOpen, setOtherResourcesOpen] = useState(false);

  useEffect(() => {
    if (!policyModal && !curriculumOpen && !otherResourcesOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPolicyModal(null);
        setCurriculumOpen(false);
        setOtherResourcesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [policyModal, curriculumOpen, otherResourcesOpen]);

  const handleStoreClick = (e, url, project, storeLabel) => {
    if (!url || url.startsWith('#')) {
      e.preventDefault();
      setPolicyModal({
        projectTitle: project.title,
        storeLabel,
      });
    }
  };

  const handleCurriculumClick = (e) => {
    e.preventDefault();
    setCurriculumOpen(true);
  };

  const handleOtherResourcesClick = (e) => {
    e.preventDefault();
    setOtherResourcesOpen(true);
  };

  const handleContactNavigate = () => {
    setPolicyModal(null);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => {
      const nameInput = document.getElementById('contact-name');
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <section
      id="projects"
      className="border-b border-slate-200/70 bg-slate-50/70 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold tracking-widest text-[#0284C7] uppercase dark:text-sky-400">
            {t.projects.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
            {t.projects.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base dark:text-slate-300">
            {t.projects.subtitle}
          </p>
        </div>

        {/* 2x2 Showcase Grid: 3 Live Mobile Apps + 1 Teaching & Curriculum Repository */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {t.projects.items.map((project) => {
            const style = accentStyles[project.accent] || accentStyles.sky;
            const isMobile = project.kind === 'mobile';

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-sky-500/40"
              >
                {/* Stylized App Screen / Curriculum Preview Header */}
                <div
                  className={`relative overflow-hidden bg-gradient-to-br ${style.gradient} p-6 text-white`}
                >
                  <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-20" />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${style.pill}`}
                      >
                        {isMobile ? (
                          <Smartphone className="h-3 w-3" />
                        ) : (
                          <BookOpen className="h-3 w-3" />
                        )}
                        {isMobile ? t.projects.liveBadge : t.projects.repoBadge}
                      </span>
                      <div className="mt-3 text-xs font-semibold text-sky-200/90">
                        {project.category}
                      </div>
                    </div>

                    {/* Mini UI Frame Mockup */}
                    <div className="w-44 shrink-0 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.03]">
                      <div className="flex items-center justify-between text-[10px] font-bold text-white/80">
                        <span className="truncate">{project.mockup.header}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </div>
                      <div className="mt-2 rounded-xl bg-white/15 p-2">
                        <div className="text-[9px] text-sky-100/80">
                          {project.mockup.statLabel}
                        </div>
                        <div className="text-sm font-extrabold text-white">
                          {project.mockup.statValue}
                        </div>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[9px] text-sky-100/90">
                        <span className="truncate">{project.mockup.cardTitle}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric}
                          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 text-[11px] font-bold ${style.badge}`}
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          {metric}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-3 text-xl font-extrabold text-[#0F172A] dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-[#0284C7] dark:text-sky-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155] dark:text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <Layers className="h-3.5 w-3.5 text-slate-400" />
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#334155] dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {isMobile ? (
                        <>
                          <a
                            href={project.playStoreUrl}
                            onClick={(e) =>
                              handleStoreClick(
                                e,
                                project.playStoreUrl,
                                project,
                                t.projects.playStoreLabel
                              )
                            }
                            target={
                              project.playStoreUrl?.startsWith('#')
                                ? undefined
                                : '_blank'
                            }
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#0284C7] dark:bg-[#0284C7] dark:hover:bg-sky-500"
                          >
                            <span>{t.projects.playStoreLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>

                          <a
                            href={project.appStoreUrl}
                            onClick={(e) =>
                              handleStoreClick(
                                e,
                                project.appStoreUrl,
                                project,
                                t.projects.appStoreLabel
                              )
                            }
                            target={
                              project.appStoreUrl?.startsWith('#')
                                ? undefined
                                : '_blank'
                            }
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0F172A] transition-all hover:border-[#0284C7] hover:text-[#0284C7] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-sky-400 dark:hover:text-sky-300"
                          >
                            <span>{t.projects.appStoreLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={handleCurriculumClick}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-sky-700"
                          >
                            <BookOpen className="h-4 w-4" />
                            <span>{t.projects.repoButtonLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={handleOtherResourcesClick}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0F172A] transition-all hover:border-[#0284C7] hover:text-[#0284C7] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-sky-400 dark:hover:text-sky-300"
                          >
                            <FolderGit2 className="h-4 w-4 text-[#0284C7] dark:text-sky-400" />
                            <span>{t.projects.otherResourcesButtonLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Friendly Company Policy Warning Modal */}
      {policyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          onClick={() => setPolicyModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/65 p-4 backdrop-blur-sm animate-fade-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-amber-200/80 bg-white p-6 shadow-2xl sm:p-7 dark:border-amber-500/30 dark:bg-slate-900"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              aria-label={t.projects.policyModal.closeBtn}
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Warning Icon & Badge */}
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/12 text-amber-600 ring-1 ring-amber-500/25 dark:bg-amber-500/15 dark:text-amber-400">
                <ShieldAlert className="h-6 w-6" />
              </span>
              <div>
                <span className="inline-block rounded-full bg-amber-500/12 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                  {t.projects.policyModal.badge}
                </span>
                <div className="mt-1 text-xs font-semibold text-[#334155] dark:text-slate-400">
                  {policyModal.projectTitle} · {policyModal.storeLabel}
                </div>
              </div>
            </div>

            {/* Title & Friendly Explanation */}
            <h3
              id="policy-modal-title"
              className="mt-5 text-lg font-extrabold text-[#0F172A] sm:text-xl dark:text-white"
            >
              {t.projects.policyModal.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#334155] dark:text-slate-300">
              {t.projects.policyModal.description}
            </p>

            <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs leading-relaxed font-medium text-[#334155] dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
              {t.projects.policyModal.ctaHint}
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#334155] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {t.projects.policyModal.closeBtn}
              </button>

              <button
                type="button"
                onClick={handleContactNavigate}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#0284C7]/25 transition-all hover:bg-sky-700"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{t.projects.policyModal.contactBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Grade Level ICT Textbook Picker Modal */}
      {curriculumOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="curriculum-modal-title"
          onClick={() => setCurriculumOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/65 p-4 backdrop-blur-sm animate-fade-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7 dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setCurriculumOpen(false)}
              aria-label={t.projects.curriculumModal.closeBtn}
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0284C7]/12 text-[#0284C7] ring-1 ring-[#0284C7]/25 dark:bg-sky-500/15 dark:text-sky-400">
                <BookOpen className="h-6 w-6" />
              </span>
              <div>
                <span className="inline-block rounded-full bg-[#0284C7]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300">
                  {t.projects.curriculumModal.badge}
                </span>
              </div>
            </div>

            <h3
              id="curriculum-modal-title"
              className="mt-4 text-lg font-extrabold text-[#0F172A] sm:text-xl dark:text-white"
            >
              {t.projects.curriculumModal.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-slate-300">
              {t.projects.curriculumModal.description}
            </p>

            {/* Grade 7–12 Grid */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {t.projects.curriculumModal.grades.map((item) => (
                <a
                  key={item.grade}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setCurriculumOpen(false)}
                  className="group/grade flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 transition-all hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-sky-400 dark:hover:bg-slate-800"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-sm font-extrabold text-white transition-colors group-hover/grade:bg-[#0284C7] dark:bg-[#0284C7] dark:group-hover/grade:bg-sky-500">
                      {item.grade}
                    </span>
                    <div>
                      <div className="text-sm font-extrabold text-[#0F172A] dark:text-white">
                        {item.label}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-[#334155] dark:text-slate-400">
                        <GraduationCap className="h-3 w-3 shrink-0 text-[#0284C7] dark:text-sky-400" />
                        <span>{item.level}</span>
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover/grade:text-[#0284C7] dark:group-hover/grade:text-sky-400" />
                </a>
              ))}
            </div>

            {/* Official Credit Notice */}
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-sky-200/80 bg-sky-50/90 p-3.5 text-xs leading-relaxed text-sky-950 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400" />
              <span>{t.projects.curriculumModal.creditNote}</span>
            </div>

            {/* Footer */}
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setCurriculumOpen(false)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#334155] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {t.projects.curriculumModal.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Other Official Education Resources Modal */}
      {otherResourcesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="other-resources-modal-title"
          onClick={() => setOtherResourcesOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/65 p-4 backdrop-blur-sm animate-fade-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7 dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setOtherResourcesOpen(false)}
              aria-label={t.projects.otherResourcesModal.closeBtn}
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0284C7]/12 text-[#0284C7] ring-1 ring-[#0284C7]/25 dark:bg-sky-500/15 dark:text-sky-400">
                <Library className="h-6 w-6" />
              </span>
              <div>
                <span className="inline-block rounded-full bg-[#0284C7]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300">
                  {t.projects.otherResourcesModal.badge}
                </span>
              </div>
            </div>

            <h3
              id="other-resources-modal-title"
              className="mt-4 text-lg font-extrabold text-[#0F172A] sm:text-xl dark:text-white"
            >
              {t.projects.otherResourcesModal.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-slate-300">
              {t.projects.otherResourcesModal.description}
            </p>

            {/* 2 Official Portal Options */}
            <div className="mt-5 grid gap-3.5">
              {t.projects.otherResourcesModal.options.map((opt) => {
                const isSala = opt.id === 'sala-digital';
                const OptionIcon = isSala ? BookOpen : FileText;

                return (
                  <a
                    key={opt.id}
                    href={opt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOtherResourcesOpen(false)}
                    className="group/opt flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition-all hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-sky-400 dark:hover:bg-slate-800"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-white transition-colors group-hover/opt:bg-[#0284C7] dark:bg-[#0284C7] dark:group-hover/opt:bg-sky-500">
                        <OptionIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-sm font-extrabold text-[#0F172A] sm:text-base dark:text-white">
                          {opt.title}
                        </div>
                        <div className="mt-0.5 text-[11px] font-bold text-[#0284C7] dark:text-sky-400">
                          {opt.subtitle}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#334155] dark:text-slate-300">
                          {opt.description}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover/opt:text-[#0284C7] dark:group-hover/opt:text-sky-400" />
                  </a>
                );
              })}
            </div>

            {/* Official Credit Disclaimer */}
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/90 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/35 dark:text-amber-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{t.projects.otherResourcesModal.creditNote}</span>
            </div>

            {/* Footer */}
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setOtherResourcesOpen(false)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#334155] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {t.projects.otherResourcesModal.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
