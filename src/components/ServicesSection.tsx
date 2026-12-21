import React, { useState } from 'react';
import {
  Stethoscope,
  ClipboardCheck,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  Activity,
  Sun,
  Smile,
  ScanLine,
  Droplets,
  Baby,
  Pill,
} from 'lucide-react';
import {
  DENTAL_SERVICES,
  SERVICE_FILTER_OPTIONS,
  buildWhatsAppUrl,
  type DentalServiceItem,
  type ServiceCategory,
} from '../data/clinicData';
import { WhatsAppIcon } from './ClinicIcons';

function ServiceIcon({ name }: { name: DentalServiceItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#0F766E]';
  switch (name) {
    case 'stethoscope':
      return <Stethoscope className={iconClass} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case 'activity':
      return <Activity className={iconClass} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} aria-hidden="true" />;
    case 'smile':
      return <Smile className={iconClass} aria-hidden="true" />;
    case 'scan':
      return <ScanLine className={iconClass} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'baby':
      return <Baby className={iconClass} aria-hidden="true" />;
    case 'pill':
      return <Pill className={iconClass} aria-hidden="true" />;
  }
}

export const ServicesSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    activeFilter === 'all'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0F766E] mb-2">
              Comprehensive Dental Care
            </p>
            <h2
              id="services-heading"
              className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] text-balance"
            >
              Our Dental Services
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Explore our full range of everyday, preventive, restorative, and family dental
              treatments. Tap any service below to ask a question or book on WhatsApp.
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter dental services"
            className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 overflow-x-auto max-w-full"
          >
            {SERVICE_FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#0D9488] ${
                    isActive
                      ? 'bg-white text-[#0B1F3A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleServices.map((service) => {
            const enquiryUrl = buildWhatsAppUrl(
              `Hello Sanap Dental Clinic. I would like to enquire about ${service.title}${
                service.priceNote ? ` (${service.priceNote})` : ''
              } and book an appointment.`
            );

            return (
              <article
                key={service.id}
                className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white hover:border-[#0D9488]/60 transition-colors p-6"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] flex items-center justify-center shrink-0">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      {service.number} · {service.categoryLabel}
                    </span>
                    {service.priceNote && (
                      <div className="text-xs sm:text-[13px] font-bold text-[#0F766E] tabular-nums mt-0.5">
                        {service.priceNote}
                      </div>
                    )}
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-[#0B1F3A] leading-snug">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed flex-1">
                  {service.description}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <a
                    href={enquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#168A47] hover:text-[#12733B] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168A47] rounded"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
