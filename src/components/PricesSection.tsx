import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import {
  CLINIC_INFO,
  PRICE_LIST,
  buildWhatsAppUrl,
} from '../data/clinicData';
import { WhatsAppIcon } from './ClinicIcons';

export const PricesSection: React.FC = () => {
  const mainWhatsappUrl = buildWhatsAppUrl(CLINIC_INFO.defaultWhatsappMessage);

  return (
    <section
      id="prices"
      aria-labelledby="prices-heading"
      className="relative bg-gradient-to-b from-[#F2F8F9] to-white pt-6 pb-12 sm:pt-8 sm:pb-14 border-b border-slate-200/70"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Strip — Compact so the price table fits immediately above the fold */}
        <div className="text-center mb-5 sm:mb-6">
          <p className="text-xs sm:text-[13px] font-semibold text-[#0F766E] tracking-wide mb-1.5">
            {CLINIC_INFO.displayName} · {CLINIC_INFO.location}
          </p>
          <h1
            id="prices-heading"
            className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] text-balance"
          >
            OUR SERVICES &amp; AFFORDABLE PRICES
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] text-slate-600 max-w-2xl mx-auto">
            Clear, upfront indicative fees in Kenyan Shillings (KES) before you visit.
          </p>
        </div>

        {/* High-Legibility Price Board */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B1F3A] text-white">
                  <th
                    scope="col"
                    className="py-3.5 px-4 sm:px-6 text-xs sm:text-sm font-semibold tracking-wide"
                  >
                    Dental Service
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 sm:px-6 text-xs sm:text-sm font-semibold tracking-wide text-right whitespace-nowrap"
                  >
                    Price
                  </th>
                  <th
                    scope="col"
                    className="hidden sm:table-cell py-3.5 pr-6 pl-2 text-xs sm:text-sm font-semibold tracking-wide text-right w-28"
                  >
                    Enquire
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PRICE_LIST.map((item, idx) => {
                  const serviceMsg = `Hello Sanap Dental Clinic. I would like to enquire about ${item.service} (${item.price}) and book an appointment.`;
                  const serviceWaUrl = buildWhatsAppUrl(serviceMsg);

                  return (
                    <tr
                      key={item.id}
                      className={`group transition-colors hover:bg-[#F0FDFA] ${
                        idx % 2 === 1 ? 'bg-slate-50/55' : 'bg-white'
                      }`}
                    >
                      <td className="py-3.5 px-4 sm:px-6 align-middle">
                        <div className="font-display text-[15px] sm:text-base font-semibold text-[#0B1F3A]">
                          {item.service}
                        </div>
                        <div className="text-xs sm:text-[13px] text-slate-500 mt-0.5 leading-snug hidden sm:block">
                          {item.summary}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 align-middle text-right whitespace-nowrap">
                        <span className="font-display text-[15px] sm:text-base font-bold text-[#0F766E] tabular-nums">
                          {item.price}
                        </span>
                      </td>
                      <td className="hidden sm:table-cell py-3.5 pr-6 pl-2 align-middle text-right whitespace-nowrap">
                        <a
                          href={serviceWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Enquire about ${item.service} on WhatsApp`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#168A47] hover:text-[#12733B] underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168A47] rounded"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ask</span>
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Required Pricing Disclaimer Note */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#F6F9FB] border-t border-slate-200/80 text-xs sm:text-[13px] text-slate-600 text-center leading-relaxed">
            Prices are indicative and may vary depending on the patient&apos;s dental condition and
            treatment requirements. Contact us for confirmation.
          </div>
        </div>

        {/* Priority WhatsApp Button Directly Below the Prices */}
        <div className="mt-6 sm:mt-7 flex flex-col items-center gap-3">
          <a
            href={mainWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-w-[300px] inline-flex items-center justify-center gap-3 px-8 py-4 sm:py-[18px] rounded-xl bg-[#168A47] hover:bg-[#12733B] active:scale-[0.99] text-white font-display text-base sm:text-lg font-bold tracking-tight transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] shadow-[0_8px_24px_-6px_rgba(22,138,71,0.45)]"
          >
            <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-[#D9FDD3]" />
            <span className="whitespace-nowrap">CHAT WITH US ON WHATSAPP</span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-600">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0B1F3A] hover:text-[#0D9488] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              <span>Call or WhatsApp: {CLINIC_INFO.phoneDisplay}</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-slate-300">
              ·
            </span>
            <a
              href="#book-appointment"
              className="font-medium text-[#0F766E] hover:underline underline-offset-4"
            >
              Or request a date online
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
