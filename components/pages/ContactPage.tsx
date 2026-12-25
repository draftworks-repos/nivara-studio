'use client';

import { useState } from 'react';
import { ExternalLink, Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import { BUDGET_RANGES, CONTACT_ROOM_TYPES } from '@/lib/data';
import {
  buildEmailHref,
  buildTelHref,
  buildWhatsAppHref,
  formatContactInquiry,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '@/lib/studio';

interface ContactPageProps {
  queryParams: Record<string, string>;
}

interface HandoffNotice {
  channel: 'whatsapp' | 'email';
  href: string;
}

export function ContactPage({ queryParams }: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>(() => ({
    name: '',
    phone: '',
    roomType: queryParams.room || '',
    budget: queryParams.budget || '',
    message: queryParams.project
      ? `I would like to enquire about a space similar to ${queryParams.project}.`
      : '',
  }));

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [handoff, setHandoff] = useState<HandoffNotice | null>(null);

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    nextValue: ContactFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (handoff) {
      setHandoff(null);
    }
  };

  const handleAction = (channel: 'whatsapp' | 'email') => {
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setHandoff(null);
      return;
    }

    const body = formatContactInquiry(values);
    const href =
      channel === 'whatsapp'
        ? buildWhatsAppHref(SITE_CONFIG.whatsapp, body)
        : buildEmailHref(
            SITE_CONFIG.email,
            `Enquiry — ${values.roomType} (${values.name.trim()})`,
            body,
          );

    setHandoff({ channel, href });

    // Trigger opening via anchor click instead of window.open so iframe sandboxes behave cleanly.
    const tempLink = document.createElement('a');
    tempLink.href = href;
    if (channel === 'whatsapp') {
      tempLink.target = '_blank';
      tempLink.rel = 'noopener noreferrer';
    }
    document.body.appendChild(tempLink);
    tempLink.click();
    document.body.removeChild(tempLink);
  };

  const telHref = buildTelHref(SITE_CONFIG.phone);
  const directWaHref = buildWhatsAppHref(SITE_CONFIG.whatsapp, SITE_CONFIG.whatsappGreeting);
  const directEmailHref = buildEmailHref(
    SITE_CONFIG.email,
    SITE_CONFIG.emailSubject,
    'Hello Nivara Studio,\n\nI would like to book a studio visit or consultation.',
  );

  return (
    <section className="bg-[#F3F2EE]">
      <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-[720px]">
          <div className="space-y-3 pb-10">
            <h1 className="font-serif text-[38px] sm:text-[48px] leading-[1.1] text-[#1F2523]">
              Contact
            </h1>
            <p className="text-base sm:text-[18px] leading-relaxed text-[#4F5855]">
              Share a few details about your home. Choosing a button below prepares your message and opens WhatsApp or your email app so you can review and send it directly.
            </p>
          </div>

          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              handleAction('whatsapp');
            }}
            className="rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-6 sm:p-8 space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="block text-base font-medium text-[#1F2523]">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your full name"
                  className="min-h-[48px] w-full rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] px-4 text-base text-[#1F2523] placeholder:text-[#6E7773] focus:border-[#2F4A4A] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#2F4A4A]"
                />
                {errors.name && (
                  <p id="contact-name-error" className="text-base text-[#8C3F2D]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-phone" className="block text-base font-medium text-[#1F2523]">
                  Phone
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  placeholder="+91 98765 43210"
                  className="min-h-[48px] w-full rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] px-4 text-base text-[#1F2523] placeholder:text-[#6E7773] focus:border-[#2F4A4A] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#2F4A4A]"
                />
                {errors.phone && (
                  <p id="contact-phone-error" className="text-base text-[#8C3F2D]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="contact-room" className="block text-base font-medium text-[#1F2523]">
                  Room type
                </label>
                <select
                  id="contact-room"
                  name="roomType"
                  value={values.roomType}
                  onChange={(e) => updateField('roomType', e.target.value)}
                  aria-invalid={Boolean(errors.roomType)}
                  aria-describedby={errors.roomType ? 'contact-room-error' : undefined}
                  className="min-h-[48px] w-full rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] px-4 text-base text-[#1F2523] focus:border-[#2F4A4A] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#2F4A4A]"
                >
                  <option value="">Select a room type</option>
                  {CONTACT_ROOM_TYPES.map((room) => (
                    <option key={room} value={room}>
                      {room}
                    </option>
                  ))}
                </select>
                {errors.roomType && (
                  <p id="contact-room-error" className="text-base text-[#8C3F2D]">
                    {errors.roomType}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-budget" className="block text-base font-medium text-[#1F2523]">
                  Budget
                </label>
                <select
                  id="contact-budget"
                  name="budget"
                  value={values.budget}
                  onChange={(e) => updateField('budget', e.target.value)}
                  aria-invalid={Boolean(errors.budget)}
                  aria-describedby={errors.budget ? 'contact-budget-error' : undefined}
                  className="min-h-[48px] w-full rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] px-4 text-base text-[#1F2523] focus:border-[#2F4A4A] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#2F4A4A]"
                >
                  <option value="">Select a budget range</option>
                  {BUDGET_RANGES.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <p id="contact-budget-error" className="text-base text-[#8C3F2D]">
                    {errors.budget}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-message" className="block text-base font-medium text-[#1F2523]">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Tell us about your home, location and rough timeline."
                className="w-full rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] px-4 py-3 text-base leading-relaxed text-[#1F2523] placeholder:text-[#6E7773] focus:border-[#2F4A4A] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#2F4A4A]"
              />
              {errors.message && (
                <p id="contact-message-error" className="text-base text-[#8C3F2D]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleAction('whatsapp')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-[#2F4A4A] px-5 text-base font-medium text-[#F3F2EE] transition-colors hover:bg-[#253C3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => handleAction('email')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] border border-[#1F2523] bg-transparent px-5 text-base font-medium text-[#1F2523] transition-colors hover:bg-[#E2E3DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send by email</span>
              </button>
            </div>

            {handoff && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[6px] border border-[#CFD1C8] bg-[#E2E3DC] p-4 space-y-2"
              >
                <p className="text-base text-[#1F2523]">
                  {handoff.channel === 'whatsapp'
                    ? 'WhatsApp is opening with your filled enquiry message. Nothing has been sent yet.'
                    : 'Your email app is opening with your filled enquiry message. Nothing has been sent yet.'}
                </p>
                <a
                  href={handoff.href}
                  target={handoff.channel === 'whatsapp' ? '_blank' : undefined}
                  rel={handoff.channel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-[#2F4A4A] border-b border-[#2F4A4A] hover:text-[#1F2523] hover:border-[#1F2523]"
                >
                  <span>
                    {handoff.channel === 'whatsapp'
                      ? 'Open WhatsApp directly'
                      : 'Open email app directly'}
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            )}
          </form>

          {/* Direct contact strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <a
              href={telHref}
              className="flex min-h-[72px] flex-col justify-center rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-5 transition-colors hover:border-[#2F4A4A]"
            >
              <span className="inline-flex items-center gap-2 text-base font-semibold text-[#1F2523]">
                <Phone className="h-4 w-4 text-[#2F4A4A]" aria-hidden="true" />
                Call
              </span>
              <span className="mt-1 text-base text-[#4F5855] tabular-nums">{SITE_CONFIG.phone}</span>
            </a>

            <a
              href={directWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[72px] flex-col justify-center rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-5 transition-colors hover:border-[#2F4A4A]"
            >
              <span className="inline-flex items-center gap-2 text-base font-semibold text-[#1F2523]">
                <MessageCircle className="h-4 w-4 text-[#2F4A4A]" aria-hidden="true" />
                WhatsApp
              </span>
              <span className="mt-1 text-base text-[#4F5855] tabular-nums">{SITE_CONFIG.whatsapp}</span>
            </a>

            <a
              href={directEmailHref}
              className="flex min-h-[72px] flex-col justify-center rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-5 transition-colors hover:border-[#2F4A4A]"
            >
              <span className="inline-flex items-center gap-2 text-base font-semibold text-[#1F2523]">
                <Mail className="h-4 w-4 text-[#2F4A4A]" aria-hidden="true" />
                Email
              </span>
              <span className="mt-1 text-base text-[#4F5855] break-all">{SITE_CONFIG.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
