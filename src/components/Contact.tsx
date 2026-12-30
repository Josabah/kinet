import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Calendar, Check, Loader2, Mail, X } from 'lucide-react';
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
  existingWebsite: string;
  _hp: string;
}

type StepField = 'name' | 'email' | 'projectType' | 'message' | 'existingWebsite';

type FormStep = {
  field: StepField;
  question: string;
  required: boolean;
};

const FORM_STEPS: FormStep[] = [
  {
    field: 'projectType',
    question: 'What type of product do you need?',
    required: true,
  },
  {
    field: 'name',
    question: "What's your name?",
    required: true,
  },
  {
    field: 'email',
    question: "What's your email?",
    required: true,
  },
  {
    field: 'message',
    question: 'Tell us about your project',
    required: true,
  },
  {
    field: 'existingWebsite',
    question: 'Do you have an existing website?',
    required: false,
  },
];

const MIN_MESSAGE_WORDS = 10;
const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const inputClass = (hasError: boolean) =>
  cn(
    'w-full rounded-xl bg-white px-4 py-3.5 text-body text-heading',
    'shadow-[0_1px_2px_rgba(16,24,40,0.04)] ring-1 ring-inset',
    'placeholder:text-muted-foreground/60',
    'transition-[box-shadow,background-color] duration-150 ease-out',
    'focus:outline-none focus:ring-2',
    hasError
      ? 'ring-destructive/70 focus:ring-destructive'
      : 'ring-heading/[0.12] focus:ring-heading',
  );

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden xmlns="http://www.w3.org/2000/svg">
    <path fill="currentColor" d={siWhatsapp.path} />
  </svg>
);

const directChannels = [
  {
    icon: Mail,
    tooltip: `Email: ${CONTACT_DIRECT.email}`,
    href: `mailto:${CONTACT_DIRECT.email}`,
    external: false,
  },
  {
    icon: WhatsAppIcon,
    tooltip: `WhatsApp: ${CONTACT_DIRECT.phone}`,
    href: CONTACT_DIRECT.whatsapp,
    external: true,
  },
  {
    icon: Calendar,
    tooltip: 'Book a discovery call',
    href: CONTACT_DIRECT.calendar,
    external: true,
  },
] as const;

const stepMotion = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.2, ease: easeOutQuint },
};

const Contact = () => {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [stepIndex, setStepIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shakeCount, setShakeCount] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    projectType: '',
    message: '',
    existingWebsite: '',
    _hp: '',
  });
  const [stepError, setStepError] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const location = useLocation();

  const currentStep = FORM_STEPS[stepIndex];
  const isLastStep = stepIndex === FORM_STEPS.length - 1;
  const progress = ((stepIndex + 1) / FORM_STEPS.length) * 100;
  const messageWords = countWords(formData.message);

  useEffect(() => {
    const service = new URLSearchParams(location.search).get('service');
    if (service) {
      setFormData((prev) => ({ ...prev, projectType: service }));
    }
  }, [location.search]);

  useEffect(() => {
    if (location.pathname !== '/contact') return;

    const focusable = stepRef.current?.querySelector<HTMLElement>(
      'input:not([type="hidden"]), textarea, button[data-choice]',
    );
    focusable?.focus({ preventScroll: true });
  }, [stepIndex, location.pathname]);

  const keepHeaderVisibleOnStepChange = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // If the section top scrolled above the fixed 64px header on mobile/desktop, pull it back cleanly
    if (rect.top < 64) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateStep = useCallback(
    (field: StepField): string | null => {
      const value = formData[field].trim();

      switch (field) {
        case 'name':
          if (!value) return 'Enter your name to continue.';
          if (value.length < 2) return 'Name must be at least 2 characters.';
          return null;
        case 'email':
          if (!value) return 'Enter your email so we can reply.';
          if (!validateEmail(value)) return 'Enter a valid email address (e.g. name@company.com).';
          return null;
        case 'projectType':
          if (!value) return 'Choose a product type to continue.';
          return null;
        case 'message':
          if (!value) return 'Share a short summary of your project.';
          if (countWords(value) < MIN_MESSAGE_WORDS) {
            return `Write at least ${MIN_MESSAGE_WORDS} words so we can prepare properly.`;
          }
          return null;
        case 'existingWebsite':
          return null;
        default:
          return null;
      }
    },
    [formData],
  );

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (stepError) setStepError(null);
  };

  const triggerStepError = (message: string) => {
    setStepError(message);
    setShakeCount((count) => count + 1);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      projectType: '',
      message: '',
      existingWebsite: '',
      _hp: '',
    });
    setStepIndex(0);
    setStepError(null);
    setSubmissionError(null);
  };

  const goNext = () => {
    if (stepIndex < FORM_STEPS.length - 1) {
      setStepIndex((i) => i + 1);
      setStepError(null);
      requestAnimationFrame(keepHeaderVisibleOnStepChange);
    }
  };

  const goBack = () => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      setStepError(null);
      requestAnimationFrame(keepHeaderVisibleOnStepChange);
    }
  };

  const handleContinue = () => {
    const error = validateStep(currentStep.field);
    if (error) {
      triggerStepError(error);
      return;
    }
    goNext();
  };

  const handleSubmit = async () => {
    setSubmissionError(null);

    for (const step of FORM_STEPS) {
      if (!step.required) continue;
      const error = validateStep(step.field);
      if (error) {
        setStepIndex(FORM_STEPS.indexOf(step));
        triggerStepError(error);
        requestAnimationFrame(keepHeaderVisibleOnStepChange);
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      let result: { success?: boolean; message?: string } = {};
      try {
        result = await response.json();
      } catch {
        result = { success: false, message: "We couldn't submit your inquiry right now. Your answers are saved below. Please try again." };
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
      resetForm();
      requestAnimationFrame(keepHeaderVisibleOnStepChange);
    } catch (error) {
      console.error('Submission failed:', error);
      const message = "We couldn't send your message. Check your connection; your answers are still saved here.";
      setSubmissionError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStepKeyDown = (e: React.KeyboardEvent) => {
    if (currentStep.field === 'message') {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        handleContinue();
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (isLastStep) {
        void handleSubmit();
      } else {
        handleContinue();
      }
    }
  };

  const renderStepField = () => {
    const field = currentStep.field;
    const hasError = Boolean(stepError);
    const errorId = hasError ? `contact-error-${field}` : undefined;

    switch (field) {
      case 'name':
        return (
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Abebe Bekele"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onKeyDown={handleStepKeyDown}
            className={inputClass(hasError)}
            autoComplete="name"
            aria-invalid={hasError}
            aria-describedby={errorId}
          />
        );
      case 'email':
        return (
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onKeyDown={handleStepKeyDown}
            className={inputClass(hasError)}
            autoComplete="email"
            aria-invalid={hasError}
            aria-describedby={errorId}
          />
        );
      case 'projectType':
        return (
          <div className="flex flex-col gap-2" role="listbox" aria-label="What type of product do you need?">
            {PROJECT_TYPE_OPTIONS.map((option) => {
              const selected = formData.projectType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  data-choice
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    handleChange('projectType', option.value);
                    setStepError(null);
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-body transition-all duration-150 ease-out active:scale-[0.99]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section-alt',
                    selected
                      ? 'bg-white font-medium text-heading ring-2 ring-inset ring-primary shadow-[0_1px_2px_rgba(16,24,40,0.06)]'
                      : 'bg-white/80 text-heading ring-1 ring-inset ring-heading/[0.09] hover:bg-white hover:ring-heading/[0.18]',
                  )}
                >
                  <span>{option.label}</span>
                  {selected && (
                    <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={2} aria-hidden />
                  )}
                </button>
              );
            })}
          </div>
        );
      case 'message':
        return (
          <div className="space-y-2">
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="What are you building and what problem does it solve? A few sentences helps us prepare."
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              onKeyDown={handleStepKeyDown}
              className={cn(inputClass(hasError), 'resize-none leading-relaxed')}
              aria-invalid={hasError}
              aria-describedby={errorId}
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground tabular-nums">
              <span>Press Cmd/Ctrl + Enter to continue</span>
              <span className={messageWords >= MIN_MESSAGE_WORDS ? 'text-heading/70' : undefined}>
                {messageWords} / {MIN_MESSAGE_WORDS} words min
              </span>
            </div>
          </div>
        );
      case 'existingWebsite':
        return (
          <input
            type="url"
            id="existingWebsite"
            name="existingWebsite"
            placeholder="https://yourcompany.com"
            value={formData.existingWebsite}
            onChange={(e) => handleChange('existingWebsite', e.target.value)}
            onKeyDown={handleStepKeyDown}
            className={inputClass(false)}
          />
        );
      default:
        return null;
    }
  };

  const DirectContactIcons = ({ className }: { className?: string }) => (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
        Or reach us via
      </p>
      <ul className="flex items-center justify-center gap-3">
        {directChannels.map((channel) => (
          <li key={channel.tooltip} className="group relative overflow-visible">
            <a
              href={channel.href}
              {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={channel.tooltip}
              className={cn(
                'inline-flex size-12 items-center justify-center rounded-xl bg-white text-heading',
                'ring-1 ring-inset ring-heading/[0.10] shadow-[0_1px_2px_rgba(16,24,40,0.04)]',
                'transition-all duration-150 ease-out hover:ring-heading/[0.22] active:scale-[0.96]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section-alt',
              )}
            >
              {channel.icon === WhatsAppIcon ? (
                <WhatsAppIcon className="size-5" />
              ) : (
                (() => {
                  const LucideIcon = channel.icon as typeof Mail;
                  return <LucideIcon className="size-5" strokeWidth={1.5} aria-hidden />;
                })()
              )}
            </a>
            <span
              role="tooltip"
              className="pointer-events-none absolute left-1/2 top-[calc(100%+8px)] z-50 -translate-x-1/2 origin-top scale-95 whitespace-nowrap rounded-md bg-heading px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-150 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100"
            >
              {channel.tooltip}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-section-alt border-t border-heading/[0.06] section-padding scroll-mt-16"
    >
      <div ref={ref} className="container mx-auto px-6 max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <motion.header
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.28, ease: easeOutQuint }}
            className="section-header"
          >
            <h2 className="section-title text-h3 sm:text-h2">
              {stepIndex === 0 ? 'Start a project' : 'Get in touch'}
            </h2>
            <p className="section-lead mx-auto">
              {stepIndex === 0
                ? 'Choose what best matches what you are building.'
                : 'A few short details and we will take it from here.'}
            </p>
          </motion.header>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.22, ease: easeOutQuint }}
              className="surface-card p-8 md:p-10 text-left"
              aria-live="polite"
              role="status"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-5">
                <Check className="h-5 w-5" strokeWidth={2} aria-hidden />
              </span>
              <h3 className="text-h4 font-display font-bold text-heading">Inquiry received</h3>
              <p className="mt-3 text-body text-muted-foreground leading-relaxed">
                Thanks for reaching out. We&apos;ll review your details and reply within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-action"
              >
                Send another inquiry
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.28, delay: 0.04, ease: easeOutQuint }}
              className="text-left"
            >
              {/* Reserved progress slot eliminates vertical layout shift when selecting an option on step 1 */}
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground tabular-nums">
                  <span>
                    Step {stepIndex + 1} of {FORM_STEPS.length}
                  </span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-heading/[0.08]">
                  <motion.div
                    className="h-full rounded-full bg-heading"
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.25, ease: easeOutQuint }}
                  />
                </div>
              </div>

              {submissionError && (
                <div
                  className="mb-6 flex items-start gap-3 rounded-xl bg-destructive/[0.08] px-4 py-3.5 text-sm text-destructive ring-1 ring-inset ring-destructive/20"
                  role="alert"
                  aria-live="polite"
                >
                  <p className="flex-1 leading-relaxed">{submissionError}</p>
                  <button
                    type="button"
                    onClick={() => setSubmissionError(null)}
                    className="shrink-0 rounded-md p-1 transition-colors hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive"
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

              <div className="min-h-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.field}
                    ref={stepRef}
                    {...stepMotion}
                    className="space-y-3"
                  >
                    <motion.div
                      key={`shake-${shakeCount}`}
                      animate={shakeCount > 0 && stepError ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
                      transition={{ duration: 0.28, ease: easeOutQuint }}
                      className="space-y-3"
                    >
                      <label
                        htmlFor={currentStep.field === 'projectType' ? undefined : currentStep.field}
                        className="block font-sans text-base font-semibold text-heading"
                      >
                        {currentStep.question}
                        {!currentStep.required && (
                          <span className="ml-2 text-sm font-normal text-muted-foreground">
                            (optional)
                          </span>
                        )}
                      </label>

                      <div>{renderStepField()}</div>

                      {stepError && (
                        <p
                          id={`contact-error-${currentStep.field}`}
                          className="text-sm font-medium text-destructive"
                          role="alert"
                        >
                          {stepError}
                        </p>
                      )}
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4">
                {stepIndex > 0 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    disabled={isSubmitting}
                    className={cn(
                      'inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-heading active:scale-[0.97]',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section-alt',
                      isSubmitting && 'pointer-events-none opacity-50',
                    )}
                  >
                    Back
                  </button>
                ) : (
                  <span aria-hidden />
                )}

                <button
                  type="button"
                  onClick={isLastStep ? () => void handleSubmit() : handleContinue}
                  disabled={isSubmitting}
                  className={cn(
                    'btn-primary gap-2 px-7',
                    isSubmitting && 'cursor-not-allowed opacity-70',
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Sending…
                    </>
                  ) : isLastStep ? (
                    'Send inquiry'
                  ) : (
                    'Continue'
                  )}
                </button>
              </div>
            </motion.div>
          )}

          <DirectContactIcons className="mt-14 pt-10 border-t border-heading/[0.08]" />
        </div>
      </div>
    </section>
  );
};

export default Contact;
