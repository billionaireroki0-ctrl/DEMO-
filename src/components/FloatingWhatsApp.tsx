import React from 'react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { WhatsAppIcon } from './ClinicIcons';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(CLINIC_INFO.defaultWhatsappMessage);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sanap Dental Clinic on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#168A47] hover:bg-[#12733B] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(11,31,58,0.28)] transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
};
