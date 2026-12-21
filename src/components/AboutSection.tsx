import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F6F9FB] py-16 sm:py-24 border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Clinic Interior Visual */}
          <div className="lg:col-span-6 order-2 lg:order-1 flex">
            <ClinicImage
              src={CLINIC_IMAGES.treatmentRoom}
              alt="Clean modern dental treatment room with white and turquoise dental chair at Sanap Dental Clinic"
              containerClassName="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100"
              className="w-full h-full object-cover"
              fallbackLabel="Sanap Dental Clinic Treatment Room"
            />
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#0F766E] mb-2">
              {CLINIC_INFO.location}
            </p>
            <h2
              id="about-heading"
              className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] text-balance"
            >
              About Sanap Dental Clinic
            </h2>

            <p className="mt-5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Sanap Dental Clinic is dedicated to providing quality dental care, patient comfort,
              practical oral health education, and affordable dental solutions for individuals and
              families in Nairobi. From routine checkups to restorative treatments, every visit is
              designed to feel calm, transparent, and welcoming.
            </p>

            <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              We believe dental care should be easy to understand and approachable. Our team takes
              time to listen to your concerns, explain recommended options in plain language, and
              help you make confident decisions about your smile.
            </p>

            <ul className="mt-7 space-y-3">
              {ABOUT_HIGHLIGHTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-[15px] font-medium text-[#0B1F3A]">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
