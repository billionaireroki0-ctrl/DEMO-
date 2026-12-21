import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import {
  CLINIC_IMAGES,
  CLINIC_INFO,
  buildWhatsAppUrl,
} from '../data/clinicData';
import { WhatsAppIcon } from './ClinicIcons';
import { ClinicImage } from './ClinicImage';

export const HeroSection: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(CLINIC_INFO.defaultWhatsappMessage);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#0F766E] mb-3">
              Dental Care in {CLINIC_INFO.location}
            </p>
            <h2
              id="hero-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1F3A] leading-[1.08] text-balance"
            >
              YOUR SMILE, OUR PRIORITY!
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Experience quality, affordable, and compassionate dental care at Sanap Dental Clinic.
              We are committed to keeping your smile healthy, confident, and beautiful.
            </p>

            {/* Primary + Secondary Hero Actions */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="#book-appointment"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1F3A] hover:bg-[#133056] text-white font-semibold text-[15px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#168A47]/35 bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#14532D] font-semibold text-[15px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168A47]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#168A47]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Quiet Clinic Key Details Row */}
            <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <div className="font-display text-sm sm:text-base font-bold text-[#0B1F3A] tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </div>
                <div className="text-xs sm:text-[13px] text-slate-500 mt-0.5">
                  Call or WhatsApp
                </div>
              </div>
              <div>
                <div className="font-display text-sm sm:text-base font-bold text-[#0B1F3A]">
                  KES Pricing
                </div>
                <div className="text-xs sm:text-[13px] text-slate-500 mt-0.5">
                  Clear fee guide
                </div>
              </div>
              <div>
                <div className="font-display text-sm sm:text-base font-bold text-[#0B1F3A]">
                  Nairobi
                </div>
                <div className="text-xs sm:text-[13px] text-slate-500 mt-0.5">
                  Kenya
                </div>
              </div>
            </div>
          </div>

          {/* Photography Column */}
          <div className="lg:col-span-6 flex">
            <ClinicImage
              src={CLINIC_IMAGES.heroDentist}
              alt="Friendly dentist attending to a smiling patient inside Sanap Dental Clinic"
              loading="eager"
              containerClassName="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[430px] rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100"
              className="w-full h-full object-cover object-center"
              fallbackLabel="Sanap Dental Clinic — Friendly Dental Care"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
