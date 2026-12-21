import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';
import { SanapToothMark } from './ClinicIcons';

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="flex items-center gap-2.5 text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488] rounded-md"
          aria-label="Sanap Dental Clinic home"
        >
          <SanapToothMark className="w-8 h-8 shrink-0" />
          <span className="font-display text-[15px] sm:text-base font-extrabold tracking-tight">
            {CLINIC_INFO.name}
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0B1F3A] transition-colors after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#0D9488] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#book-appointment"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
          >
            Book Appointment
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1F3A] hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#0D9488]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Slide-down Navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-slate-200 bg-white px-4 sm:px-6 py-4"
        >
          <ul className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="flex items-center py-3 text-base font-medium text-[#0B1F3A] hover:text-[#0D9488] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href="#book-appointment"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Book Appointment
            </a>
            <a
              href={CLINIC_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg border border-slate-200 text-[#0B1F3A] hover:bg-slate-50 text-sm font-semibold transition-colors tabular-nums whitespace-nowrap"
            >
              Call {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
