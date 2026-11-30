'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, Check, Copy, ExternalLink, FileText, Info, Mail } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared';
import { Button, Card } from '@/components/ui';
import {
  buildEmailEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  CONTACT_AVAILABILITY,
  ENQUIRY_BUDGET_OPTIONS,
  ENQUIRY_SERVICE_OPTIONS,
  ENQUIRY_TIMELINE_OPTIONS,
  formatEnquiryMessage,
  resolveEnquiryServiceParam,
  type ProjectEnquiryFormValues,
} from '@/content';
import { cn } from '@/lib/utils';

type FieldName = keyof ProjectEnquiryFormValues;
type FormErrors = Partial<Record<FieldName, string>>;

interface PreparedDispatch {
  mode: 'whatsapp' | 'email' | 'preview';
  url?: string;
  message: string;
}

const INITIAL_VALUES: ProjectEnquiryFormValues = {
  service: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  budgetRange: '',
  timeline: '',
  description: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: ProjectEnquiryFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.service.trim()) {
    errors.service = 'Please select a service or solution.';
  }

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedEmail = values.email.trim();
  const trimmedPhone = values.phone.trim();
  const phoneDigits = trimmedPhone.replace(/[^\d]/g, '');

  if (!trimmedEmail && !trimmedPhone) {
    errors.email = 'Please provide an email address or a phone/WhatsApp number so we can reply.';
    errors.phone = 'Provide either a phone/WhatsApp number or an email address.';
  } else {
    if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address (for example, name@company.com).';
    }

    if (trimmedPhone && phoneDigits.length < 7) {
      errors.phone = 'Please enter a valid phone or WhatsApp number (at least 7 digits).';
    }
  }

  if (values.description.trim().length < 20) {
    errors.description =
      'Please tell us a bit more about your project goals or requirements (at least 20 characters).';
  }

  return errors;
}

const INPUT_BASE_CLASS =
  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-navy placeholder:text-muted-foreground/75 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring';

function ServiceQueryPreselector({ onSelect }: { onSelect: (service: string) => void }) {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service');

  useEffect(() => {
    const resolved = resolveEnquiryServiceParam(serviceParam);
    if (resolved) {
      onSelect(resolved);
    }
  }, [serviceParam, onSelect]);

  return null;
}

export function ProjectEnquiryForm() {
  const [values, setValues] = useState<ProjectEnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedReady, setValidatedReady] = useState(false);
  const [prepared, setPrepared] = useState<PreparedDispatch | null>(null);
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  const handlePreselectService = useCallback((service: string) => {
    setValues((prev) => (prev.service === service ? prev : { ...prev, service }));
    setErrors((prev) => {
      if (!prev.service) return prev;
      const next = { ...prev };
      delete next.service;
      return next;
    });
  }, []);

  const updateField = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setValidatedReady(false);
    setErrors((prev) => {
      if (
        !prev[field] &&
        !(field === 'email' && prev.phone) &&
        !(field === 'phone' && prev.email)
      ) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      // Clear paired missing-contact error once the user starts typing either channel
      if (field === 'email' && value.trim()) {
        delete next.phone;
      }
      if (field === 'phone' && value.trim()) {
        delete next.email;
      }
      return next;
    });
  };

  const runValidation = (): boolean => {
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    const firstErrorField = Object.keys(validationErrors)[0] as FieldName | undefined;
    if (firstErrorField) {
      setValidatedReady(false);
      setPrepared(null);
      const element = formRef.current?.querySelector<HTMLElement>(`[name="${firstErrorField}"]`);
      element?.focus();
      return false;
    }

    return true;
  };

  /**
   * Prevents implicit Enter-key submission from launching an email client unexpectedly.
   * Instead validates fields and directs the user to explicitly pick an enabled channel.
   */
  const handleExplicitValidate = () => {
    if (!runValidation()) {
      return;
    }

    setValidatedReady(true);
    actionsRef.current?.focus();
  };

  const handleDispatch = (mode: 'whatsapp' | 'email' | 'preview') => {
    if (!runValidation()) {
      return;
    }

    const message = formatEnquiryMessage(values);

    if (mode === 'whatsapp') {
      const url = buildWhatsAppEnquiryUrl(values);
      if (!url) {
        return;
      }

      setValidatedReady(false);
      setPrepared({ mode: 'whatsapp', url, message });
      setCopied(false);
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    if (mode === 'email') {
      const url = buildEmailEnquiryUrl(values);
      if (!url) {
        return;
      }

      setValidatedReady(false);
      setPrepared({ mode: 'email', url, message });
      setCopied(false);
      window.location.href = url;
      return;
    }

    setValidatedReady(false);
    setPrepared({ mode: 'preview', message });
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!prepared) {
      return;
    }

    try {
      await navigator.clipboard.writeText(prepared.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  // Deduplicate identical messages when both email and phone are missing
  const errorEntries = Object.entries(errors) as [FieldName, string][];

  return (
    <Card variant="default" padding="md" className="gap-5 rounded-2xl bg-white p-6 sm:p-7">
      <Suspense fallback={null}>
        <ServiceQueryPreselector onSelect={handlePreselectService} />
      </Suspense>

      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-brand-navy text-xl font-semibold tracking-tight">
            Tell Us About Your Project
          </h2>
          <span className="text-muted-foreground text-xs">* Required fields</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Complete the quick brief below — include at least an email or phone number so we can get
          back to you.
        </p>
      </div>

      {/* Accessible Validation Error Summary */}
      {errorEntries.length > 0 ? (
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-900"
        >
          <div className="flex items-center gap-2 font-semibold">
            <AlertCircle className="text-destructive size-4 shrink-0" aria-hidden="true" />
            <span>Please review the highlighted fields before continuing:</span>
          </div>
          <ul className="list-disc space-y-1 pl-6 text-xs leading-relaxed">
            {errorEntries.map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <form
        ref={formRef}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          handleExplicitValidate();
        }}
        className="flex flex-col gap-5"
      >
        {/* Service Selection */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-service" className="text-brand-navy text-sm font-medium">
            Service / Solution <span className="text-destructive">*</span>
          </label>
          <select
            id="enquiry-service"
            name="service"
            value={values.service}
            onChange={(event) => updateField('service', event.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'enquiry-service-error' : undefined}
            className={cn(INPUT_BASE_CLASS, errors.service ? 'border-destructive' : 'border-input')}
          >
            <option value="">Select a service or solution</option>
            {ENQUIRY_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p id="enquiry-service-error" className="text-destructive text-xs">
              {errors.service}
            </p>
          ) : null}
        </div>

        {/* Name & Company */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="enquiry-name" className="text-brand-navy text-sm font-medium">
              Full Name <span className="text-destructive">*</span>
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={values.name}
              onChange={(event) => updateField('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
              className={cn(INPUT_BASE_CLASS, errors.name ? 'border-destructive' : 'border-input')}
            />
            {errors.name ? (
              <p id="enquiry-name-error" className="text-destructive text-xs">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="enquiry-company" className="text-brand-navy text-sm font-medium">
              Company / Business Name{' '}
              <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <input
              id="enquiry-company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Your business or organisation"
              value={values.company}
              onChange={(event) => updateField('company', event.target.value)}
              className={cn(INPUT_BASE_CLASS, 'border-input')}
            />
          </div>
        </div>

        {/* Contact Details: Email or Phone (At least one required) */}
        <div className="flex flex-col gap-2">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="enquiry-email" className="text-brand-navy text-sm font-medium">
                Email Address
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={values.email}
                onChange={(event) => updateField('email', event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'enquiry-email-error' : 'enquiry-contact-hint'}
                className={cn(
                  INPUT_BASE_CLASS,
                  errors.email ? 'border-destructive' : 'border-input',
                )}
              />
              {errors.email ? (
                <p id="enquiry-email-error" className="text-destructive text-xs">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="enquiry-phone" className="text-brand-navy text-sm font-medium">
                Phone / WhatsApp Number
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+234 800 000 0000"
                value={values.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'enquiry-phone-error' : 'enquiry-contact-hint'}
                className={cn(
                  INPUT_BASE_CLASS,
                  errors.phone ? 'border-destructive' : 'border-input',
                )}
              />
              {errors.phone ? (
                <p id="enquiry-phone-error" className="text-destructive text-xs">
                  {errors.phone}
                </p>
              ) : null}
            </div>
          </div>

          <p id="enquiry-contact-hint" className="text-muted-foreground text-xs">
            Please provide at least one contact method (email or phone/WhatsApp).{' '}
            <span className="text-destructive">*</span>
          </p>
        </div>

        {/* Optional Budget Range & Timeline */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="enquiry-budget" className="text-brand-navy text-sm font-medium">
              Budget / Scope Range{' '}
              <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <select
              id="enquiry-budget"
              name="budgetRange"
              value={values.budgetRange}
              onChange={(event) => updateField('budgetRange', event.target.value)}
              className={cn(INPUT_BASE_CLASS, 'border-input')}
            >
              <option value="">Select a scope or budget tier</option>
              {ENQUIRY_BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="enquiry-timeline" className="text-brand-navy text-sm font-medium">
              Expected Timeline{' '}
              <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <select
              id="enquiry-timeline"
              name="timeline"
              value={values.timeline}
              onChange={(event) => updateField('timeline', event.target.value)}
              className={cn(INPUT_BASE_CLASS, 'border-input')}
            >
              <option value="">Select expected timeline</option>
              {ENQUIRY_TIMELINE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Project Description */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="enquiry-description" className="text-brand-navy text-sm font-medium">
              Project Description <span className="text-destructive">*</span>
            </label>
            <span className="text-muted-foreground text-xs">
              {values.description.trim().length} chars
            </span>
          </div>
          <textarea
            id="enquiry-description"
            name="description"
            rows={5}
            placeholder="Outline your business requirements, target users or branches, key features, or any integrations needed..."
            value={values.description}
            onChange={(event) => updateField('description', event.target.value)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? 'enquiry-description-error' : 'enquiry-description-hint'
            }
            className={cn(
              INPUT_BASE_CLASS,
              'min-h-32 resize-y leading-relaxed',
              errors.description ? 'border-destructive' : 'border-input',
            )}
          />
          {errors.description ? (
            <p id="enquiry-description-error" className="text-destructive text-xs">
              {errors.description}
            </p>
          ) : (
            <p id="enquiry-description-hint" className="text-muted-foreground text-xs">
              Include key workflows, number of branches/users (if applicable), or existing tools.
            </p>
          )}
        </div>

        {/* Friendly Pre-Send Note */}
        <div
          role="note"
          className="border-brand-blue-border bg-brand-blue-soft/65 text-brand-navy flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed"
        >
          <Info className="text-brand-blue mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            Your enquiry will open in WhatsApp or your email application for you to review and send.
          </p>
        </div>

        {/* Validation confirmation after pressing Enter */}
        {validatedReady ? (
          <div
            role="status"
            aria-live="polite"
            className="bg-success-soft text-success rounded-xl border border-emerald-200 px-4 py-3 text-xs font-medium"
          >
            Your enquiry details look good. Choose WhatsApp or Email below to send it.
          </div>
        ) : null}

        {/* Explicit Send Channel Actions */}
        <div
          ref={actionsRef}
          tabIndex={-1}
          aria-label="Enquiry delivery options"
          className="flex flex-col gap-3 pt-1 focus:outline-none"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              size="lg"
              disabled={!CONTACT_AVAILABILITY.whatsappReady}
              aria-describedby={
                !CONTACT_AVAILABILITY.whatsappReady ? 'whatsapp-pending-note' : undefined
              }
              onClick={() => handleDispatch('whatsapp')}
              className="flex-1 bg-[#15803D] text-white shadow-xs hover:bg-[#166534] hover:shadow-md focus-visible:ring-[#15803D]"
            >
              <WhatsAppIcon className="size-4.5" />
              {CONTACT_AVAILABILITY.whatsappReady
                ? 'Send via WhatsApp'
                : 'WhatsApp Recipient Pending'}
            </Button>

            <Button
              type="button"
              size="lg"
              variant="default"
              disabled={!CONTACT_AVAILABILITY.emailReady}
              aria-describedby={!CONTACT_AVAILABILITY.emailReady ? 'email-pending-note' : undefined}
              onClick={() => handleDispatch('email')}
              className="flex-1"
            >
              <Mail aria-hidden="true" />
              {CONTACT_AVAILABILITY.emailReady ? 'Send via Email' : 'Email Recipient Pending'}
            </Button>
          </div>

          {!CONTACT_AVAILABILITY.whatsappReady || !CONTACT_AVAILABILITY.emailReady ? (
            <div className="bg-warning-soft text-warning flex flex-col gap-2 rounded-xl border border-amber-200 px-4 py-3 text-xs leading-relaxed">
              {!CONTACT_AVAILABILITY.whatsappReady ? (
                <p id="whatsapp-pending-note">
                  Direct WhatsApp dispatch is disabled until a verified Obimiz WhatsApp number is
                  configured.
                </p>
              ) : null}
              {!CONTACT_AVAILABILITY.emailReady ? (
                <p id="email-pending-note">
                  Direct Email dispatch is disabled until a verified Obimiz email address is
                  configured.
                </p>
              ) : null}
            </div>
          ) : null}

          <Button
            type="button"
            size="default"
            variant="outline"
            onClick={() => handleDispatch('preview')}
            className="w-full"
          >
            <FileText aria-hidden="true" />
            Preview your enquiry
          </Button>
        </div>
      </form>

      {/* Post-Preparation Handoff / Preview Panel */}
      {prepared ? (
        <div
          role="status"
          aria-live="polite"
          className="border-brand-blue-border bg-surface-muted flex flex-col gap-4 rounded-xl border p-5"
        >
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-brand-navy text-base font-semibold">
                {prepared.mode === 'whatsapp'
                  ? 'Enquiry prepared for WhatsApp'
                  : prepared.mode === 'email'
                    ? 'Enquiry prepared for your email application'
                    : 'Your formatted enquiry preview'}
              </h3>
              <span className="text-brand-blue text-xs font-semibold">
                {prepared.mode === 'preview' ? 'Preview Ready' : 'Review & Send in App'}
              </span>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {prepared.mode === 'preview'
                ? 'Review your formatted message below, copy it, or choose WhatsApp or Email above to send.'
                : `Your enquiry opened in ${prepared.mode === 'whatsapp' ? 'WhatsApp' : 'your email application'}. Review the details there and press send to deliver it.`}
            </p>
          </div>

          <pre className="border-border text-brand-navy max-h-56 overflow-auto rounded-lg border bg-white p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap">
            {prepared.message}
          </pre>

          <div className="flex flex-wrap items-center gap-2.5">
            {prepared.url ? (
              <Button asChild size="sm" variant="outline">
                <a
                  href={prepared.url}
                  target={prepared.mode === 'whatsapp' ? '_blank' : undefined}
                  rel={prepared.mode === 'whatsapp' ? 'noopener noreferrer' : undefined}
                >
                  Open {prepared.mode === 'whatsapp' ? 'WhatsApp' : 'Email App'} Again
                  <ExternalLink aria-hidden="true" />
                </a>
              </Button>
            ) : null}

            <Button type="button" size="sm" variant="secondary" onClick={handleCopyMessage}>
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              {copied ? 'Copied Enquiry' : 'Copy Formatted Enquiry'}
            </Button>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
