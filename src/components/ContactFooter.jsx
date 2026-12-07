import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  UserCheck,
  Send,
  Check,
  Copy,
  ArrowUp,
  Building2,
} from 'lucide-react';

export default function ContactFooter({ t }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success-mailto | success-formspree | error
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('heasonetra580@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formState;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!name.trim() || !emailValid || !message.trim()) {
      setStatus('error');
      return;
    }

    const endpoint = t.contact.formspreeEndpoint;
    if (endpoint) {
      setStatus('sending');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (res.ok) {
          setStatus('success-formspree');
          setFormState({ name: '', email: '', subject: '', message: '' });
          return;
        }
      } catch {
        // Fall through to mailto fallback if network/endpoint fails
      }
    }

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:heasonetra580@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    setStatus('success-mailto');
  };

  return (
    <footer
      id="contact"
      className="bg-[#0F172A] text-slate-200 dark:bg-[#070B14]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold tracking-widest text-sky-400 uppercase">
            {t.contact.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Contact Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact + Academic Reference */}
          <div className="space-y-6 lg:col-span-5">
            {/* Direct Contact Cards */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-white">
                  {t.contact.directTitle}
                </h3>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-500/60 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{t.contact.form.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t.contact.form.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 space-y-3.5">
                {t.contact.directCards.map((card) => {
                  const Icon =
                    card.id === 'phone'
                      ? Phone
                      : card.id === 'email'
                        ? Mail
                        : MapPin;

                  const content = (
                    <div className="flex items-start gap-3.5 rounded-xl border border-slate-800 bg-[#0F172A]/80 p-4 transition-colors hover:border-[#0284C7]/60">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0284C7]/15 text-sky-400">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-400">
                          {card.label}
                        </div>
                        <div className="mt-0.5 break-all text-sm font-bold text-white">
                          {card.value}
                        </div>
                      </div>
                    </div>
                  );

                  return card.href ? (
                    <a key={card.id} href={card.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={card.id}>{content}</div>
                  );
                })}
              </div>
            </div>

            {/* Academic & Professional Reference Card */}
            <div className="rounded-2xl border border-sky-500/25 bg-gradient-to-br from-slate-900 to-[#0F172A] p-6">
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-sky-400 uppercase">
                <UserCheck className="h-4 w-4" />
                <span>{t.contact.referenceTitle}</span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-extrabold text-white">
                  {t.contact.reference.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-sky-300">
                  {t.contact.reference.role}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-300">
                  <Building2 className="h-3.5 w-3.5 text-slate-400" />
                  <span>{t.contact.reference.institution}</span>
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-2 border-t border-slate-800 pt-4 text-xs font-semibold text-slate-300 sm:flex-row sm:flex-wrap sm:gap-4">
                <a
                  href={`tel:${t.contact.reference.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-sky-300"
                >
                  <Phone className="h-3.5 w-3.5 text-sky-400" />
                  <span>{t.contact.reference.phone}</span>
                </a>
                <a
                  href={`mailto:${t.contact.reference.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-sky-300"
                >
                  <Mail className="h-3.5 w-3.5 text-sky-400" />
                  <span>{t.contact.reference.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-white">
                {t.contact.formTitle}
              </h3>
              <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
                {t.contact.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-bold text-slate-300"
                    >
                      {t.contact.form.nameLabel} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder={t.contact.form.namePlaceholder}
                      className="w-full rounded-xl border border-slate-700 bg-[#0F172A] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#0284C7] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-bold text-slate-300"
                    >
                      {t.contact.form.emailLabel} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder={t.contact.form.emailPlaceholder}
                      className="w-full rounded-xl border border-slate-700 bg-[#0F172A] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#0284C7] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-bold text-slate-300"
                  >
                    {t.contact.form.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, subject: e.target.value }))
                    }
                    placeholder={t.contact.form.subjectPlaceholder}
                    className="w-full rounded-xl border border-slate-700 bg-[#0F172A] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#0284C7] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-bold text-slate-300"
                  >
                    {t.contact.form.messageLabel} *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder={t.contact.form.messagePlaceholder}
                    className="w-full resize-y rounded-xl border border-slate-700 bg-[#0F172A] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#0284C7] focus:outline-none"
                  />
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-300"
                  >
                    {t.contact.form.errorMessage}
                  </div>
                )}

                {(status === 'success-mailto' ||
                  status === 'success-formspree') && (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-300"
                  >
                    <div className="font-bold">{t.contact.form.successTitle}</div>
                    <div className="mt-1">
                      {status === 'success-formspree'
                        ? t.contact.form.successFormspree
                        : t.contact.form.successMailto}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0284C7]/25 transition-all hover:bg-sky-500 disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === 'sending'
                      ? t.contact.form.sending
                      : t.contact.form.submit}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <div>
            <p className="font-semibold text-slate-300">
              © {new Date().getFullYear()} {t.footer.rights}
            </p>
            <p className="mt-1 text-slate-500">{t.footer.builtWith}</p>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 font-semibold text-slate-300 transition-colors hover:border-[#0284C7]/60 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5 text-sky-400" />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
