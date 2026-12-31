import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar, Check, Loader2, Mail, X } from 'lucide-react';
import { siWhatsapp } from 'simple-icons';
import { useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { CONTACT_DIRECT, PROJECT_TYPE_OPTIONS } from '@/config/contact';

interface FormData {
  name: string;
  email: string;
  projectType: string;
  message: string;
  _hp: string;
}

type FieldErrors = Partial<Record<'projectType' | 'name' | 'email' | 'message', string>>;

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const darkInputClass = (hasError: boolean) =>
  cn(
    'w-full rounded-xl bg-white/[0.06] px-4 py-3 text-body text-[#F8F9FA]',
    'shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ring-1 ring-inset',
    'placeholder:text-slate-400/70',
    'transition-[box-shadow,background-color] duration-150 ease-out',
    'focus:outline-none focus:bg-white/[0.09] focus:ring-2',
    hasError
      ? 'ring-red-400/70 focus:ring-red-400'
      : 'ring-white/[0.12] focus:ring-primary',
  );

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden xmlns="http://www.w3.org/2000/svg">
    <path fill="currentColor" d={siWhatsapp.path} />
  </svg>
);

const INITIAL_FORM_DATA: FormData = {
  name: '',
  email: '',
  projectType: '',
  message: '',
  _hp: '',
};

const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const Contact = () => {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const rimBeamRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  const handleRimPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !rimBeamRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    rimBeamRef.current.style.setProperty('--cx', `${x}px`);
    rimBeamRef.current.style.opacity = '1';
  };

  const handleRimPointerLeave = () => {
    if (rimBeamRef.current) rimBeamRef.current.style.opacity = '0';
  };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const service = new URLSearchParams(location.search).get('service');
    if (service) {
      setFormData((prev) => ({ ...prev, projectType: service }));
      setFieldErrors((prev) => ({ ...prev, projectType: undefined }));
    }
  }, [location.search]);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field !== '_hp' && fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateAll = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (!formData.projectType.trim()) {
      errors.projectType = 'Choose a product type.';
    }
    const trimmedName = formData.name.trim();
    if (!trimmedName) {
      errors.name = 'Enter your name.';
    } else if (trimmedName.length < 2) {
      errors.name = 'Name must be at least 2 characters.';
    }
    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      errors.email = 'Enter your email.';
    } else if (!validateEmail(trimmedEmail)) {
      errors.email = 'Enter a valid email address.';
    }
    if (!formData.message.trim()) {
      errors.message = 'Tell us briefly what you are building.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmissionError(null);

    const errors = validateAll();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          existingWebsite: '',
        }),
      });

      let result: { success?: boolean; message?: string } = {};
      try {
        result = await response.json();
      } catch {
        result = {
          success: false,
          message:
            "We couldn't submit your inquiry right now. Your answers are saved below. Please try again.",
        };
      }

      if (!response.ok || !result?.success) {
        const serverMessage =
          typeof result?.message === 'string' && result.message.trim()
            ? result.message.trim()
            : "We couldn't submit your inquiry right now. Your answers are saved below. Please try again.";
        setSubmissionError(serverMessage);
        toast.error(serverMessage);
        return;
      }

      setSubmitted(true);
      setFormData(INITIAL_FORM_DATA);
      setFieldErrors({});
      setSubmissionError(null);
    } catch (error) {
      console.error('Submission failed:', error);
      const message =
        "We couldn't send your message. Check your connection; your answers are still saved here.";
      setSubmissionError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      onPointerMove={handleRimPointerMove}
      onPointerLeave={handleRimPointerLeave}
      className="ink-grain navy-atmosphere-contact relative z-20 -mt-7 sm:-mt-10 rounded-t-[28px] sm:rounded-t-[40px] overflow-hidden shadow-[0_-24px_60px_-24px_rgba(3,8,18,0.28)] pt-20 pb-14 sm:pt-24 sm:pb-16 md:pt-28 md:pb-20 scroll-mt-16"
    >
      {/* Subtle hairline zenith rim matching the opening hero canvas, brightening toward cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
        style={{
          background:
            'linear-gradient(90deg, transparent 14%, rgba(147, 197, 253, 0.22) 50%, transparent 86%)',
        }}
      >
        <div
          ref={rimBeamRef}
          className="absolute inset-0 opacity-0 transition-opacity duration-300 ease-out"
          style={{
            background:
              'radial-gradient(320px 8px at var(--cx, 50%) 50%, rgba(255, 255, 255, 0.65) 0%, rgba(147, 197, 253, 0.45) 36%, transparent 100%)',
          }}
        />
      </div>
      <div ref={ref} className="container mx-auto px-6 relative z-10 max-w-6xl">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.28, ease: easeOutQuint }}
          className="section-header mx-auto max-w-2xl text-center"
        >
          <h2 className="section-title text-h3 sm:text-h2 text-[#F8F9FA]">Ready to build?</h2>
          <p className="section-lead mx-auto max-w-[54ch] text-[#CBD5E1] leading-[1.6] text-balance">
            You hand us the vision. You get back software you can rely on, and the freedom to focus on sales and growth.
          </p>
        </motion.header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start lg:gap-8">
          {/* Left column: Fast Lane */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.28, delay: prefersReducedMotion ? 0 : 0.04, ease: easeOutQuint }}
            className="surface-card-dark flex flex-col p-6 md:p-8"
          >
            <h3 className="font-display text-h5 font-bold text-[#F8F9FA] tracking-[-0.015em]">
              Talk directly with the builders
            </h3>
            <p className="mt-2.5 text-sm sm:text-body text-[#CBD5E1] leading-[1.6]">
              Skip the form and grab a quick slot to walk through your scope, timeline, and fit.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={CONTACT_DIRECT.calendar}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-between gap-2 px-5 focus-visible:ring-offset-[#071124]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
                  Book a 15-min discovery call
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-90" strokeWidth={1.75} aria-hidden />
              </a>

              <a
                href={CONTACT_DIRECT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass w-full justify-between gap-2 px-5 font-medium"
              >
                <span className="inline-flex items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  Chat on WhatsApp
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" strokeWidth={1.75} aria-hidden />
              </a>
            </div>

            <a
              href={`mailto:${CONTACT_DIRECT.email}`}
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-sm text-sm text-slate-300 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#FF6E26]" strokeWidth={1.6} aria-hidden />
              <span>{CONTACT_DIRECT.email}</span>
            </a>
          </motion.div>

          {/* Right column: Single-step Project Brief Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.28, delay: prefersReducedMotion ? 0 : 0.08, ease: easeOutQuint }}
            className="surface-card-dark p-6 md:p-8"
          >
            {submitted ? (
              <div className="py-6 text-left" aria-live="polite" role="status">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-[#FF6E26] ring-1 ring-inset ring-primary/25 mb-5">
                  <Check className="h-5 w-5" strokeWidth={2} aria-hidden />
                </span>
                <h3 className="text-h4 font-display font-bold text-[#F8F9FA]">
                  Inquiry received
                </h3>
                <p className="mt-3 text-body text-[#CBD5E1] leading-[1.6] max-w-[46ch]">
                  Thanks for reaching out. We&apos;ll review your details and reply within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex min-h-11 items-center text-body font-semibold text-[#FF6E26] transition-colors duration-150 hover:text-[#FF8547]"
                >
                  Send another brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-display text-h5 font-bold text-[#F8F9FA] tracking-[-0.015em]">
                    Send a quick brief
                  </h3>
                  <p className="mt-1.5 text-sm text-[#CBD5E1] leading-[1.6]">
                    Share a few details and we&apos;ll reply within one business day.
                  </p>
                </div>

                {submissionError && (
                  <div
                    className="flex items-start gap-3 rounded-xl bg-red-500/10 px-4 py-3.5 text-sm text-red-200 ring-1 ring-inset ring-red-400/30"
                    role="alert"
                    aria-live="polite"
                  >
                    <p className="flex-1 leading-relaxed">{submissionError}</p>
                    <button
                      type="button"
                      onClick={() => setSubmissionError(null)}
                      className="shrink-0 rounded-md p-1 transition-colors hover:bg-red-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                      aria-label="Dismiss error"
                    >
                      <X className="size-4" strokeWidth={1.75} />
                    </button>
                  </div>
                )}

                <input
                  type="text"
                  name="_hp"
                  value={formData._hp}
                  onChange={(e) => handleChange('_hp', e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden
                />

                {/* 1. Project type pills */}
                <fieldset>
                  <legend className="mb-2.5 block text-sm font-semibold text-[#F8F9FA]">
                    What are you building?
                  </legend>
                  <div
                    className="grid grid-cols-2 gap-2 sm:grid-cols-3"
                    role="radiogroup"
                    aria-label="What are you building?"
                  >
                    {PROJECT_TYPE_OPTIONS.map((option) => {
                      const selected = formData.projectType === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => handleChange('projectType', option.value)}
                          className={cn(
                            'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-all duration-150 ease-out active:scale-[0.97] sm:px-3 sm:text-sm',
                            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#071124]',
                            selected
                              ? 'bg-primary text-white ring-1 ring-inset ring-primary'
                              : 'bg-white/[0.06] text-slate-200 ring-1 ring-inset ring-white/[0.12] hover:bg-white/[0.10] hover:text-white',
                          )}
                        >
                          {selected && (
                            <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden />
                          )}
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                  {fieldErrors.projectType && (
                    <p className="mt-2 text-sm font-medium text-red-400" role="alert">
                      {fieldErrors.projectType}
                    </p>
                  )}
                </fieldset>

                {/* 2. Name + Email side-by-side on desktop */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-[#F8F9FA]"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      placeholder="Abebe Bekele"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      autoComplete="name"
                      className={darkInputClass(Boolean(fieldErrors.name))}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-error-name' : undefined}
                    />
                    {fieldErrors.name && (
                      <p
                        id="contact-error-name"
                        className="mt-1.5 text-sm font-medium text-red-400"
                        role="alert"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-semibold text-[#F8F9FA]"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      autoComplete="email"
                      className={darkInputClass(Boolean(fieldErrors.email))}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-error-email' : undefined}
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-error-email"
                        className="mt-1.5 text-sm font-medium text-red-400"
                        role="alert"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* 3. Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-[#F8F9FA]"
                  >
                    Tell us what you&apos;re building and your target timeline
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="What problem does the product solve, where are you today, and when do you want to launch?"
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={cn(darkInputClass(Boolean(fieldErrors.message)), 'resize-y leading-relaxed')}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-error-message' : undefined}
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-error-message"
                      className="mt-1.5 text-sm font-medium text-red-400"
                      role="alert"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F8F9FA] px-7 text-body font-semibold text-[#071124] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-150 ease-out hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#071124] sm:w-auto sm:min-w-[180px]',
                      isSubmitting && 'cursor-not-allowed opacity-70',
                    )}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden />
                        Sending…
                      </>
                    ) : (
                      'Send brief'
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
