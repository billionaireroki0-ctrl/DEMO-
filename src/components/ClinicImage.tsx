import React, { useState } from 'react';
import { SanapToothMark } from './ClinicIcons';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export const ClinicImage: React.FC<ClinicImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-slate-100',
  loading = 'lazy',
  fallbackLabel = 'Sanap Dental Clinic',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={containerClassName}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div
          className="w-full h-full min-h-[180px] flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#0B1F3A] via-[#133056] to-[#0F766E] text-white"
          role="img"
          aria-label={alt}
        >
          <SanapToothMark className="w-10 h-10" />
          <span className="font-display text-sm font-semibold tracking-tight text-white/90">
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
};
