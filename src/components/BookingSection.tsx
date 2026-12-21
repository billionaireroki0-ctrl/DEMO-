import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Copy, Check, Info } from 'lucide-react';
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  buildWhatsAppUrl,
} from '../data/clinicData';
import { WhatsAppIcon } from './ClinicIcons';

interface BookingFormState {
  patientName: string;
  phoneNumber: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  message: string;
}

const INITIAL_FORM: BookingFormState = {
  patientName: '',
  phoneNumber: '',
  preferredDate: '',
  preferredTime: '',
  service: 'General Dental Consultation',
  message: '',
};

const TIME_SLOTS = [
  '8:30 AM',
  '9:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const BookingSection: React.FC = () => {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const minDate = useMemo(() => getTodayIso(), []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookingFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submittedMessage) {
      setSubmittedMessage(null);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (!form.patientName.trim()) {
      nextErrors.patientName = 'Please enter your full name.';
    }
    const digitsOnly = form.phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.phoneNumber = 'Please enter a valid phone number (e.g. 0701140301).';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select your preferred date.';
    }
    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please choose the dental service you need.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildBookingMessage = (): string => {
    const lines = [
      'Hello Sanap Dental Clinic, I would like to request an appointment:',
      `• Patient Name: ${form.patientName.trim()}`,
      `• Phone Number: ${form.phoneNumber.trim()}`,
      `• Preferred Date: ${form.preferredDate}`,
      `• Preferred Time: ${form.preferredTime}`,
      `• Dental Service: ${form.service}`,
    ];
    if (form.message.trim()) {
      lines.push(`• Additional Notes: ${form.message.trim()}`);
    }
    lines.push('Please confirm availability. Thank you.');
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const msg = buildBookingMessage();
    const waUrl = buildWhatsAppUrl(msg);
    setSubmittedMessage(msg);
    setCopied(false);

    // Open WhatsApp via a synthetic anchor click while keeping a direct fallback button visible.
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const generatedWaUrl = submittedMessage
    ? buildWhatsAppUrl(submittedMessage)
    : buildWhatsAppUrl(CLINIC_INFO.defaultWhatsappMessage);

  return (
    <section
      id="book-appointment"
      aria-labelledby="booking-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0F766E] mb-2">
              Easy WhatsApp Booking
            </p>
            <h2
              id="booking-heading"
              className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] text-balance"
            >
              Request an Appointment
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Fill in your preferred date, time, and service below. Submitting the form prepares
              your details and opens WhatsApp so you can send your request straight to our team on{' '}
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-semibold text-[#0B1F3A] hover:text-[#0D9488] tabular-nums underline-offset-4 hover:underline"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              .
            </p>

            {/* Clear Confirmation Policy Notice */}
            <div className="mt-7 rounded-2xl border border-[#0D9488]/25 bg-[#F0FDFA] p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B1F3A]">
                    Important Booking Notice
                  </h3>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    Submitting this form sends an appointment request only. Your appointment is{' '}
                    <span className="font-semibold text-[#0B1F3A]">
                      only confirmed after Sanap Dental Clinic responds
                    </span>{' '}
                    to verify your preferred date and time.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-slate-200 space-y-2 text-sm text-slate-600">
              <p className="font-semibold text-[#0B1F3A]">How it works:</p>
              <p>1. Enter your details and choose a dental service.</p>
              <p>2. Send the pre-filled message to our WhatsApp line.</p>
              <p>3. Wait for our friendly team to confirm your slot.</p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F6F9FB] p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      Patient Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="booking-name"
                      name="patientName"
                      type="text"
                      autoComplete="name"
                      value={form.patientName}
                      onChange={handleChange}
                      placeholder="e.g. Grace Wanjiku"
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-colors ${
                        errors.patientName ? 'border-rose-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.patientName && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.patientName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      Phone Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phoneNumber"
                      type="tel"
                      autoComplete="tel"
                      value={form.phoneNumber}
                      onChange={handleChange}
                      placeholder="e.g. 0712 345 678"
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0B1F3A] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-colors ${
                        errors.phoneNumber ? 'border-rose-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      Preferred Appointment Date <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="booking-date"
                      name="preferredDate"
                      type="date"
                      min={minDate}
                      value={form.preferredDate}
                      onChange={handleChange}
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0B1F3A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-colors ${
                        errors.preferredDate ? 'border-rose-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      Preferred Appointment Time <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="booking-time"
                      name="preferredTime"
                      value={form.preferredTime}
                      onChange={handleChange}
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-colors ${
                        errors.preferredTime ? 'border-rose-500' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select a time</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.preferredTime && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.preferredTime}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    Dental Service Required <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-colors"
                  >
                    {DENTAL_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                        {svc.priceNote ? ` (${svc.priceNote})` : ''}
                      </option>
                    ))}
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    Additional Message <span className="font-normal text-slate-500">(Optional)</span>
                  </label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share any symptoms, questions, or special requests..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-colors resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-col gap-3">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#168A47] hover:bg-[#12733B] text-white font-display text-base font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#D9FDD3]" />
                    <span>Send Appointment Request via WhatsApp</span>
                  </button>
                  <p className="text-xs text-slate-500 text-center flex items-center justify-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Appointments are only confirmed once Sanap Dental Clinic replies.</span>
                  </p>
                </div>
              </form>

              {/* Inline Confirmation Card with Direct Fallback Link */}
              {submittedMessage && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#168A47]/35 bg-white p-5 animate-fade-up"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#168A47] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-sm font-bold text-[#0B1F3A]">
                        Your WhatsApp booking message is ready
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">
                        If WhatsApp did not open automatically, tap the button below to send your
                        request. Remember, your appointment is confirmed only after our team replies.
                      </p>
                      <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 font-sans leading-relaxed">
                        {submittedMessage}
                      </pre>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <a
                          href={generatedWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#168A47] hover:bg-[#12733B] text-white text-sm font-semibold transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4 shrink-0" />
                          <span>Open WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1F3A] text-sm font-semibold transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-4 h-4 text-[#168A47]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
