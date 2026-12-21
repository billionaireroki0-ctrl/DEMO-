import React from 'react';
import { Phone, MapPin } from 'lucide-react';
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  NAV_LINKS,
  buildWhatsAppUrl,
} from '../data/clinicData';
import { SanapToothMark, WhatsAppIcon } from './ClinicIcons';

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(CLINIC_INFO.defaultWhatsappMessage);
  const footerServices = DENTAL_SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#071526] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white focus-visible:outline-2 focus-visible:outline-[#2DD4BF] rounded"
            >
              <SanapToothMark className="w-8 h-8 shrink-0" />
              <span className="font-display text-base font-extrabold tracking-tight">
                {CLINIC_INFO.name}
              </span>
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-xs">
              Quality, affordable, and compassionate dental care in Nairobi, Kenya. Committed to
              keeping your smile healthy, confident, and comfortable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dental Services */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Dental Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerServices.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-[#2DD4BF] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.location}</span>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#2DD4BF] shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#4ADE80] hover:text-[#86EFAC] transition-colors font-medium"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp {CLINIC_INFO.phoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 Sanap Dental Clinic. All Rights Reserved.</p>
          <p>Nairobi, Kenya · Prices shown in KES</p>
        </div>
      </div>
    </footer>
  );
};
