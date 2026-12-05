import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import { useLanguage } from '../contexts/LanguageContext';
import { UI_TEXT } from '../data/i18n';
import { CONTACT_LINKS, PROFILE_DATA } from '../data/profile';

interface DoubleArrowProps {
  className?: string;
}

const DoubleArrow: React.FC<DoubleArrowProps> = ({ className = '' }) => (
  <span
    aria-hidden="true"
    className={`relative inline-flex h-5 w-5 items-center justify-center overflow-hidden ${className}`}
  >
    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5" />
    <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 text-[#e2c08a] transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
  </span>
);

export const ContactPage: React.FC = () => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].contact;

  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
    } catch {
      const input = document.createElement('textarea');
      input.value = CONTACT_LINKS.email;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
    }

    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFormError(t.errRequired);
      setFormSent(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError(t.errInvalidEmail);
      setFormSent(false);
      return;
    }

    setFormError(null);
    const bodyLines = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      '',
      trimmedMessage,
    ].join('\n');

    const mailtoHref = `mailto:${CONTACT_LINKS.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoHref;
    setFormSent(true);
  };

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-10 px-4 pt-28 pb-12 sm:px-8 sm:pt-32 lg:px-12">
      <Reveal>
        <section
          aria-labelledby="contact-page-title"
          className="svc-plaque p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* COLONNE GAUCHE */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div>
                <p className="micro-label text-[#e2c08a]">{t.eyebrow}</p>
                <h1
                  id="contact-page-title"
                  className="mt-4 font-display text-4xl font-medium leading-[1.02] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.75rem]"
                >
                  {t.title}
                </h1>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                  {t.intro}
                </p>
              </div>

              {/* 3 pilules .glass interactives */}
              <div className="flex flex-col gap-3.5">
                {/* Pilule 1 : Email direct + Copier en 1 clic */}
                <div className="glass flex flex-wrap items-center justify-between gap-3 rounded-3xl px-5 py-4 transition-colors hover:border-[#e2c08a]/50">
                  <a
                    href={`mailto:${CONTACT_LINKS.email}`}
                    className="group flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#e2c08a]/40 bg-[#d57a2a]/15 text-[#e2c08a]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="micro-label text-[0.62rem] text-[#928b81]">
                        {t.directEmail}
                      </p>
                      <p className="truncate font-display text-base font-medium text-white group-hover:text-[#e2c08a]">
                        {CONTACT_LINKS.email}
                      </p>
                    </div>
                    <DoubleArrow className="ml-1 shrink-0 text-[#bcb6ad]" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                      copied
                        ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                        : 'border-white/20 bg-white/[0.06] text-white hover:bg-white hover:text-[#070504]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.copy}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Pilule 2 : LinkedIn */}
                <a
                  href={CONTACT_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass group flex items-center justify-between gap-3 rounded-3xl px-5 py-4 transition-colors hover:border-[#e2c08a]/50"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/18 bg-white/[0.05] font-display text-sm font-semibold text-[#e2c08a]">
                      in
                    </span>
                    <div className="min-w-0">
                      <p className="micro-label text-[0.62rem] text-[#928b81]">
                        {t.linkedinLabel}
                      </p>
                      <p className="truncate font-display text-base font-medium text-white group-hover:text-[#e2c08a]">
                        {t.linkedinValue}
                      </p>
                    </div>
                  </div>
                  <DoubleArrow className="shrink-0 text-[#bcb6ad]" />
                </a>

                {/* Pilule 3 : GitHub */}
                <a
                  href={CONTACT_LINKS.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass group flex items-center justify-between gap-3 rounded-3xl px-5 py-4 transition-colors hover:border-[#e2c08a]/50"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/18 bg-white/[0.05] font-display text-sm font-semibold text-white">
                      GH
                    </span>
                    <div className="min-w-0">
                      <p className="micro-label text-[0.62rem] text-[#928b81]">
                        {t.githubLabel}
                      </p>
                      <p className="truncate font-display text-base font-medium text-white group-hover:text-[#e2c08a]">
                        github.com/YalcinkayaDeniz
                      </p>
                    </div>
                  </div>
                  <DoubleArrow className="shrink-0 text-[#bcb6ad]" />
                </a>
              </div>
            </div>

            {/* COLONNE DROITE : PLAQUE CV + FORMULAIRE */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="glass plaque-ring rounded-[34px] p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e2c08a]/45 bg-[#d57a2a]/15 text-[#e2c08a]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="micro-label text-[0.64rem] text-[#e2c08a]">
                        {t.cvEyebrow}
                      </p>
                      <h2 className="font-display text-xl font-medium text-white">
                        {PROFILE_DATA.fullName}
                      </h2>
                    </div>
                  </div>

                  <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] text-[#bcb6ad]">
                    {t.updated2026}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#bcb6ad] sm:text-sm">
                  {t.cvBullets.map((item) => (
                    <li key={item.bold} className="flex items-start gap-2">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#d57a2a]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-medium text-white">
                          {item.bold}
                        </strong>{' '}
                        {item.rest}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={CONTACT_LINKS.cvUrl}
                    download={CONTACT_LINKS.cvDownloadName}
                    className="btn-pill btn-pill-solid text-xs sm:text-sm"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.downloadCv}</span>
                  </a>
                  <a
                    href={CONTACT_LINKS.cvUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-pill text-xs sm:text-sm"
                  >
                    <span>{t.openTab}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <form
                onSubmit={handleFormSubmit}
                noValidate
                className="glass rounded-[34px] p-6 sm:p-7"
              >
                <div className="mb-4">
                  <p className="micro-label text-[0.64rem] text-[#e2c08a]">
                    {t.formEyebrow}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-medium text-white sm:text-xl">
                    {t.formTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[#bcb6ad]"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      required
                      className="w-full rounded-2xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-[#928b81]/70 focus:border-[#e2c08a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[#bcb6ad]"
                    >
                      {t.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      required
                      className="w-full rounded-2xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-[#928b81]/70 focus:border-[#e2c08a] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-3.5">
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[#bcb6ad]"
                  >
                    {t.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.subjectPlaceholder}
                    required
                    className="w-full rounded-2xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-[#928b81]/70 focus:border-[#e2c08a] focus:outline-none"
                  />
                </div>

                <div className="mt-3.5">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#bcb6ad]"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.messagePlaceholder}
                    required
                    className="w-full resize-y rounded-2xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-[#928b81]/70 focus:border-[#e2c08a] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200"
                  >
                    {formError}
                  </p>
                )}

                {formSent && (
                  <p
                    role="status"
                    className="mt-3 rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-3.5 py-2 text-xs text-emerald-200"
                  >
                    {t.sentStatusPrefix} {CONTACT_LINKS.email}.
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-[#928b81]">
                    {t.directMailClient} ({CONTACT_LINKS.email})
                  </span>
                  <button
                    type="submit"
                    className="btn-pill btn-pill-solid text-xs sm:text-sm"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.sendBtn}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
};
