import React, { useState } from 'react';
import { Phone, MapPin, CheckCircle2, Send } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { WhatsAppIcon } from './ClinicIcons';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const mainWhatsappUrl = buildWhatsAppUrl(CLINIC_INFO.defaultWhatsappMessage);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before sending.');
      return;
    }
    setError(null);

    const text = [
      `Hello Sanap Dental Clinic, my name is ${name.trim()}.`,
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(text);
    setSentUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F6F9FB] py-16 sm:py-24 border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#0F766E] mb-2">
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] text-balance"
          >
            Contact {CLINIC_INFO.displayName}
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            Reach out by phone or WhatsApp for price confirmations, service questions, or to plan
            your next visit in Nairobi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Contact Details + Map Placeholder */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0B1F3A]">
                  {CLINIC_INFO.name}
                </h3>
                <p className="text-sm text-slate-600 mt-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.location}</span>
                </p>
              </div>

              <div className="divide-y divide-slate-100 border-t border-slate-100">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center justify-between py-4 group focus-visible:outline-2 focus-visible:outline-[#0D9488] rounded"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500">Phone (Tap to Call)</div>
                      <div className="font-display text-base font-bold text-[#0B1F3A] group-hover:text-[#0D9488] transition-colors tabular-nums">
                        {CLINIC_INFO.phoneDisplay}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#0F766E]">Call now</span>
                </a>

                <a
                  href={mainWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-4 group focus-visible:outline-2 focus-visible:outline-[#168A47] rounded"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#168A47] flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500">WhatsApp</div>
                      <div className="font-display text-base font-bold text-[#0B1F3A] group-hover:text-[#168A47] transition-colors tabular-nums">
                        {CLINIC_INFO.phoneDisplay}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#168A47]">Chat now</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#133056] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
                <a
                  href={mainWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#168A47] hover:bg-[#12733B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Easy-to-Update Google Maps Location Placeholder (No Invented Address/Coordinates) */}
            <div className="flex-1 rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col">
              {CLINIC_INFO.mapEmbedUrl ? (
                <iframe
                  title="Sanap Dental Clinic Location Map"
                  src={CLINIC_INFO.mapEmbedUrl}
                  className="w-full h-full min-h-[220px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex-1 min-h-[210px] flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-[#F0F7F8] via-white to-[#ECFDF5]">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B1F3A] text-[#2DD4BF] flex items-center justify-center mb-3.5">
                    <MapPin className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0B1F3A]">
                    Nairobi, Kenya — Map Coming Soon
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 max-w-xs leading-relaxed">
                    Google Maps pin will appear here once the exact street address is provided.
                    Message us on WhatsApp for directions before your visit.
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Sanap Dental Clinic. Could you please share your exact location and directions in Nairobi?'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#0B1F3A] hover:underline underline-offset-4 transition-colors"
                  >
                    <span>Request directions on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 flex">
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-center">
              <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                Send Us a Quick Message
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Have a question about a procedure, indicative price, or dental care for your family?
                Send your enquiry straight to our WhatsApp line.
              </p>

              <form onSubmit={handleContactSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      Your Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      Phone Number <span className="font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0712 345 678"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-[#0B1F3A] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    Message <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="How can Sanap Dental Clinic help you?"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-colors resize-y"
                  />
                </div>

                {error && <p className="text-sm font-medium text-rose-600">{error}</p>}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-display text-[15px] font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Message via WhatsApp</span>
                </button>
              </form>

              {sentUrl && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#168A47]/30 bg-[#F0FDF4] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-[#168A47] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-[#14532D]">
                      Your message is ready to send on WhatsApp.
                    </span>
                  </div>
                  <a
                    href={sentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#168A47] hover:bg-[#12733B] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
