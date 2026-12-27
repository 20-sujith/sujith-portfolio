import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:sujith.7121@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'idle', message: '' });
      return;
    }

    // Never display a fake success message if no backend/submission service is configured
    if (!CONTACT_ENDPOINT) {
      setStatus({
        type: 'unconfigured',
        message:
          'Form validated successfully, but no backend submission service is configured yet (set VITE_CONTACT_ENDPOINT in your .env file to enable direct sending). You can send this message directly via email below.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Thank you for reaching out. Your message has been sent successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send your message right now. Please try again or email sujith.7121@gmail.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-[var(--bg)]/55 px-4 py-3.5 text-sm text-primary placeholder:text-muted/75 transition-all duration-300 focus:border-[var(--accent-orange)] focus:outline-none ${
      errors[field] ? 'border-[#ff4f8b]' : 'border-subtle'
    }`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16">
        <div className="contact-reveal flex items-center gap-4">
          <span className="h-px w-10 accent-line" />
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
            06 — Contact
          </span>
        </div>

        <h2 className="contact-reveal mt-5 max-w-4xl font-sans text-4xl font-bold uppercase leading-[0.98] tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
          LET&apos;S BUILD SOMETHING GREAT
          <span style={{ color: 'var(--accent-orange)' }}>.</span>
        </h2>

        <p className="contact-reveal mt-5 max-w-xl text-base text-secondary md:text-lg">
          Have a project or opportunity in mind? Let&apos;s connect.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact details */}
          <div className="contact-reveal flex flex-col justify-between lg:col-span-5">
            <div className="space-y-6">
              <a
                href="mailto:sujith.7121@gmail.com"
                className="group flex items-start gap-4 border-b border-subtle pb-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-subtle bg-[var(--surface)] text-[var(--accent-orange)]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Email
                  </p>
                  <p className="mt-1 text-base font-medium text-primary transition-colors group-hover:text-[var(--accent-orange)]">
                    sujith.7121@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+916369712171"
                className="group flex items-start gap-4 border-b border-subtle pb-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-subtle bg-[var(--surface)] text-[var(--accent-orange)]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Phone
                  </p>
                  <p className="mt-1 text-base font-medium text-primary transition-colors group-hover:text-[var(--accent-orange)]">
                    +91 6369712171
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 border-b border-subtle pb-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-subtle bg-[var(--surface)] text-[var(--accent-pink)]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Location
                  </p>
                  <p className="mt-1 text-base font-medium text-primary">
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/in/sujith-s-0560b5258"
                  target="_blank"
                  rel="noreferrer"
                  className="surface-panel inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-primary transition-colors hover:border-[var(--accent-orange)]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/20-sujith"
                  target="_blank"
                  rel="noreferrer"
                  className="surface-panel inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-primary transition-colors hover:border-[var(--accent-orange)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href="/Sujith_S_Resume.pdf"
                  download="Sujith_S_Resume.pdf"
                  className="surface-panel inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-primary transition-colors hover:border-[var(--accent-pink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download CV
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="contact-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-panel rounded-2xl p-7 md:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass('name')}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#ff4f8b]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#ff4f8b]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry / Job opportunity"
                  className={inputClass('subject')}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[#ff4f8b]">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, or role..."
                  className={`${inputClass('message')} resize-y`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#ff4f8b]">{errors.message}</p>
                )}
              </div>

              {status.type === 'success' && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#ff4f8b]/35 bg-[#ff4f8b]/10 p-4 text-sm text-primary">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4f8b]" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div className="mt-5 rounded-xl border border-[var(--accent-orange)]/40 bg-[var(--accent-orange)]/10 p-4 text-sm text-primary">
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-orange)' }}
                    />
                    <div className="space-y-2.5">
                      <p className="leading-relaxed text-secondary">{status.message}</p>
                      <a
                        href={buildMailtoUrl()}
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-orange)] underline underline-offset-4 hover:opacity-80"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open in Email Client
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#ff7a3d] to-[#ff4f8b] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white shadow-[0_12px_30px_rgba(255,95,90,0.28)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_16px_36px_rgba(255,95,90,0.4)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>

                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {CONTACT_ENDPOINT ? 'Direct submission active' : 'Email fallback ready'}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
