'use client';

import { useRef, useState } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, Info, Mail, MessageSquare } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import {
  buildEmailEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  CONTACT_CONFIG,
  ENQUIRY_BUDGET_OPTIONS,
  ENQUIRY_SERVICE_OPTIONS,
  ENQUIRY_TIMELINE_OPTIONS,
  formatEnquiryMessage,
  type ProjectEnquiryFormValues,
} from '@/content';
import { cn } from '@/lib/utils';

type FieldName = keyof ProjectEnquiryFormValues;
type FormErrors = Partial<Record<FieldName, string>>;

interface PreparedDispatch {
  channel: 'whatsapp' | 'email';
  url: string;
  message: string;
  destinationConfigured: boolean;
}

const INITIAL_VALUES: ProjectEnquiryFormValues = {
  service: ENQUIRY_SERVICE_OPTIONS[0] ?? '',
  name: '',
  company: '',
  email: '',
  phone: '',
  budgetRange: '',
  timeline: '',
  description: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: ProjectEnquiryFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.service.trim()) {
    errors.service = 'Please select the service or solution you are enquiring about.';
  }

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please provide an email address so Obimiz can reply.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (values.phone.trim() && values.phone.replace(/[^\d]/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone or WhatsApp number, or leave this field blank.';
  }

  if (!values.budgetRange.trim()) {
    errors.budgetRange = 'Please select an approximate budget or project scope.';
  }

  if (!values.timeline.trim()) {
    errors.timeline = 'Please select your expected project timeline.';
  }

  if (values.description.trim().length < 20) {
    errors.description =
      'Please describe your project goals, challenges, or requirements (at least 20 characters).';
  }

  return errors;
}

const INPUT_BASE_CLASS =
  'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-brand-navy placeholder:text-muted-foreground/75 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring';

export function ProjectEnquiryForm() {
  const [values, setValues] = useState<ProjectEnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<PreparedDispatch | null>(null);
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const updateField = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleDispatch = (channel: 'whatsapp' | 'email') => {
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    const firstErrorField = Object.keys(validationErrors)[0] as FieldName | undefined;
    if (firstErrorField) {
      setPrepared(null);
      const element = formRef.current?.querySelector<HTMLElement>(`[name="${firstErrorField}"]`);
      element?.focus();
      return;
    }

    const message = formatEnquiryMessage(values);
    const url =
      channel === 'whatsapp' ? buildWhatsAppEnquiryUrl(values) : buildEmailEnquiryUrl(values);
    const destinationConfigured =
      channel === 'whatsapp'
        ? Boolean(CONTACT_CONFIG.whatsappDigits)
        : Boolean(CONTACT_CONFIG.email);

    setPrepared({
      channel,
      url,
      message,
      destinationConfigured,
    });
    setCopied(false);

    if (channel === 'whatsapp') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = url;
    }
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

  const errorEntries = Object.entries(errors) as [FieldName, string][];

  return (
    <Card variant="default" padding="lg" className="gap-6 bg-white">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="soft" className="font-mono text-[11px] uppercase">
            Project Enquiry Builder
          </Badge>
          <span className="text-muted-foreground text-xs">Fields marked * are required</span>
        </div>
        <h2 className="font-display text-brand-navy text-2xl font-semibold tracking-tight">
          Tell us about your project
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Complete the structured brief below, then choose WhatsApp or Email to send your enquiry
          directly from your device.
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
          handleDispatch('email');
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
              Company / Business Name
            </label>
            <input
              id="enquiry-company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Optional business or organisation name"
              value={values.company}
              onChange={(event) => updateField('company', event.target.value)}
              className={cn(INPUT_BASE_CLASS, 'border-input')}
            />
          </div>
        </div>

        {/* Contact Details: Email & Phone */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="enquiry-email" className="text-brand-navy text-sm font-medium">
              Email Address <span className="text-destructive">*</span>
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
              aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
              className={cn(INPUT_BASE_CLASS, errors.email ? 'border-destructive' : 'border-input')}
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
              placeholder="Optional contact number"
              value={values.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
              className={cn(INPUT_BASE_CLASS, errors.phone ? 'border-destructive' : 'border-input')}
            />
            {errors.phone ? (
              <p id="enquiry-phone-error" className="text-destructive text-xs">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        {/* Budget Range & Timeline */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="enquiry-budget" className="text-brand-navy text-sm font-medium">
              Budget / Scope Range <span className="text-destructive">*</span>
            </label>
            <select
              id="enquiry-budget"
              name="budgetRange"
              value={values.budgetRange}
              onChange={(event) => updateField('budgetRange', event.target.value)}
              aria-invalid={Boolean(errors.budgetRange)}
              aria-describedby={errors.budgetRange ? 'enquiry-budget-error' : undefined}
              className={cn(
                INPUT_BASE_CLASS,
                errors.budgetRange ? 'border-destructive' : 'border-input',
              )}
            >
              <option value="">Select a scope or budget tier</option>
              {ENQUIRY_BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.budgetRange ? (
              <p id="enquiry-budget-error" className="text-destructive text-xs">
                {errors.budgetRange}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="enquiry-timeline" className="text-brand-navy text-sm font-medium">
              Expected Timeline <span className="text-destructive">*</span>
            </label>
            <select
              id="enquiry-timeline"
              name="timeline"
              value={values.timeline}
              onChange={(event) => updateField('timeline', event.target.value)}
              aria-invalid={Boolean(errors.timeline)}
              aria-describedby={errors.timeline ? 'enquiry-timeline-error' : undefined}
              className={cn(
                INPUT_BASE_CLASS,
                errors.timeline ? 'border-destructive' : 'border-input',
              )}
            >
              <option value="">Select expected timeline</option>
              {ENQUIRY_TIMELINE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.timeline ? (
              <p id="enquiry-timeline-error" className="text-destructive text-xs">
                {errors.timeline}
              </p>
            ) : null}
          </div>
        </div>

        {/* Project Description */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="enquiry-description" className="text-brand-navy text-sm font-medium">
              Project Description <span className="text-destructive">*</span>
            </label>
            <span className="text-muted-foreground font-mono text-[11px]">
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

        {/* Honest Pre-Send Disclosure */}
        <div
          role="note"
          className="border-brand-blue-border bg-brand-blue-soft/65 text-brand-navy flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed"
        >
          <Info className="text-brand-blue mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>Important:</strong> This website does not store form submissions on a backend
            server. Selecting an option below prepares a formatted message so you can complete
            sending it in WhatsApp or your email app.
          </p>
        </div>

        {/* Send Actions */}
        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <Button
            type="button"
            size="lg"
            variant="default"
            onClick={() => handleDispatch('whatsapp')}
            className="flex-1"
          >
            <MessageSquare aria-hidden="true" />
            Send via WhatsApp
          </Button>

          <Button
            type="button"
            size="lg"
            variant="navy"
            onClick={() => handleDispatch('email')}
            className="flex-1"
          >
            <Mail aria-hidden="true" />
            Send via Email
          </Button>
        </div>
      </form>

      {/* Honest Post-Preparation Handoff Panel */}
      {prepared ? (
        <div
          role="status"
          aria-live="polite"
          className="border-brand-blue-border bg-surface-muted flex flex-col gap-4 rounded-xl border p-5"
        >
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-brand-navy text-base font-semibold">
                Enquiry prepared for{' '}
                {prepared.channel === 'whatsapp' ? 'WhatsApp' : 'your email application'}
              </h3>
              <Badge variant="soft">Action Required in App</Badge>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Your enquiry has <strong>not</strong> been stored or sent automatically by this
              website. Please review and press send inside{' '}
              {prepared.channel === 'whatsapp' ? 'WhatsApp' : 'your email client'} to deliver it.
            </p>
            {!prepared.destinationConfigured ? (
              <p className="text-warning pt-1 text-xs font-medium">
                Note: The official Obimiz{' '}
                {prepared.channel === 'whatsapp' ? 'WhatsApp number' : 'email address'} is pending
                verified configuration in this build — you can copy the prepared brief below or
                select the recipient directly in your app.
              </p>
            ) : null}
          </div>

          <pre className="border-border text-brand-navy max-h-56 overflow-auto rounded-lg border bg-white p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap">
            {prepared.message}
          </pre>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button asChild size="sm" variant="outline">
              <a
                href={prepared.url}
                target={prepared.channel === 'whatsapp' ? '_blank' : undefined}
                rel={prepared.channel === 'whatsapp' ? 'noopener noreferrer' : undefined}
              >
                Open {prepared.channel === 'whatsapp' ? 'WhatsApp' : 'Email App'} Again
                <ExternalLink aria-hidden="true" />
              </a>
            </Button>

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
