import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Loader2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { submitContactForm, ContactPayload } from '../services/contactService';

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactPayload>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Please provide a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof ContactPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== 'website' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    const result = await submitContactForm({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      website: form.website || '',
    });

    setIsSubmitting(false);

    if (result.ok) {
      setStatus({ type: 'success', message: result.message });
      setForm({ fullName: '', email: '', subject: '', message: '', website: '' });
    } else {
      setStatus({
        type: 'error',
        message: result.message,
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Heading & Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
              <span className="h-px w-6 bg-[var(--accent)]" />
              <span>Contact</span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight text-[var(--foreground)]">
              Let&apos;s Build Something Together.
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--muted)]">
              Have an interesting opportunity, project idea, or collaboration in mind?
              I&apos;d love to hear from you.
            </p>

            {/* Social & Direct Links */}
            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${SITE_CONFIG.socials.email}`}
                className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--card-background)] p-4 transition-all duration-200 hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                      {SITE_CONFIG.socials.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
              </a>

              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--card-background)] p-4 transition-all duration-200 hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--foreground)]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      GitHub
                    </p>
                    <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                      github.com/Snehil-1804
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
              </a>

              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--card-background)] p-4 transition-all duration-200 hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--foreground)]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                      Snehil Priyam
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[var(--border)] bg-[var(--card-background)] p-6 sm:p-8 space-y-5"
            >
              {/* Anti-spam honeypot field */}
              <input
                type="text"
                name="website"
                value={form.website || ''}
                onChange={(e) => handleChange('website', e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--foreground-soft)]"
                  >
                    Full Name <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`mt-2 w-full rounded-2xl border bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                      errors.fullName ? 'border-red-500' : 'border-[var(--border)]'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--foreground-soft)]"
                  >
                    Email Address <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-2 w-full rounded-2xl border bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                      errors.email ? 'border-red-500' : 'border-[var(--border)]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--foreground-soft)]"
                >
                  Subject <span className="text-[var(--accent)]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Internship opportunity, AI/ML collaboration, or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`mt-2 w-full rounded-2xl border bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                    errors.subject ? 'border-red-500' : 'border-[var(--border)]'
                  }`}
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-red-600">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--foreground-soft)]"
                >
                  Message <span className="text-[var(--accent)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share details about your role, project, or how we can work together..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-2 w-full resize-y rounded-2xl border bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                    errors.message ? 'border-red-500' : 'border-[var(--border)]'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 text-sm text-[var(--foreground)]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <div className="space-y-1.5">
                      <p>{status.message}</p>
                      <a
                        href={`mailto:${SITE_CONFIG.socials.email}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Email {SITE_CONFIG.socials.email} directly</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[var(--muted)]">
                  Direct inbox:{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.socials.email}`}
                    className="font-medium text-[var(--foreground)] hover:text-[var(--accent)]"
                  >
                    {SITE_CONFIG.socials.email}
                  </a>
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:opacity-70 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
