import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F6F9FB] py-16 sm:py-24 border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#0F766E] mb-2">
            Inside Our Clinic
          </p>
          <h2
            id="gallery-heading"
            className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] text-balance"
          >
            Photo Gallery
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            Take a closer look at our treatment rooms, modern equipment, patient consultations, and
            welcoming waiting lounge.
          </p>
        </div>

        {/* Asymmetric Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative text-left rounded-2xl overflow-hidden border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] ${
                item.id === 'reception-area' ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
              aria-label={`View larger image: ${item.title}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                  <ClinicImage
                    src={item.src}
                    alt={item.alt}
                    containerClassName="w-full h-full overflow-hidden"
                    className={`w-full h-full object-cover ${
                      item.cropClass ?? 'object-center'
                    }`}
                    fallbackLabel={item.title}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#071526]/75 via-[#071526]/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/90 text-[#0B1F3A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                  <span className="text-xs font-medium text-[#99F6E4]">
                    {item.category}
                  </span>
                  <h3 className="font-display text-base font-bold leading-snug mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Viewer */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071526]/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#071526] aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
              <ClinicImage
                src={activeItem.src}
                alt={activeItem.alt}
                containerClassName="w-full h-full overflow-hidden"
                className={`w-full h-full object-cover ${activeItem.cropClass ?? 'object-center'}`}
                fallbackLabel={activeItem.title}
              />

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#0B1F3A] hover:bg-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#0D9488]"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#0B1F3A] hover:bg-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#0D9488]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#0B1F3A] hover:bg-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#0D9488]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#0F766E]">
                  {activeItem.category} · {(selectedIndex ?? 0) + 1} / {GALLERY_ITEMS.length}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display text-lg font-bold text-[#0B1F3A] mt-0.5"
                >
                  {activeItem.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{activeItem.caption}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
