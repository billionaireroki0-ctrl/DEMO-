import React from 'react';
import { WHY_CHOOSE_ITEMS, CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { WhatsAppIcon } from './ClinicIcons';

export const WhyChooseSection: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(CLINIC_INFO.defaultWhatsappMessage);

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-[#0B1F3A] text-white py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2DD4BF] mb-2">
              Patient-First Dentistry
            </p>
            <h2
              id="why-choose-heading"
              className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
            >
              Why Choose Sanap Dental Clinic?
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-slate-300 leading-relaxed">
              Practical, reassuring dental care built around clear communication, fair pricing, and
              your everyday comfort.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#168A47] hover:bg-[#12733B] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Ask Us Anything</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 border-t border-white/15 pt-10">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div key={item.number} className="flex flex-col">
              <span className="font-display text-sm font-bold text-[#2DD4BF] tabular-nums mb-2.5">
                {item.number}.
              </span>
              <h3 className="font-display text-lg font-bold text-white tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
