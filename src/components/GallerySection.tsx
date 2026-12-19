import React, { useEffect, useState } from 'react';
import { GALLERY_ITEMS, GalleryItem, resolveAssetPath } from '../data/siteData';

interface GallerySectionProps {
  onNavigateCommunal: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onNavigateCommunal }) => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    if (selectedItem) {
      document.body.classList.add('overflow-hidden');
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-teal-400 font-semibold text-sm uppercase tracking-wider">
              Real Results Across Bristol &amp; South Wales
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-2">
              Our Work
            </h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base max-w-md">
            Explore our recent residential, commercial, and communal cleaning work. Click any photo to zoom in for a closer look.
          </p>
        </div>

        {/* 6 Classy Image-with-Description Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {GALLERY_ITEMS.map((item) => {
            const imgSrc = resolveAssetPath(item.image);
            return (
              <article
                key={item.id}
                className="group bg-slate-800/80 border border-slate-700/80 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:border-teal-500/60 hover:shadow-xl hover:shadow-teal-950/30 transition"
              >
                <div>
                  {/* Clickable Image Container for Lightbox Zoom */}
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Zoom image: ${item.title}`}
                    className="relative block w-full aspect-[16/10] overflow-hidden bg-slate-950 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-400 cursor-zoom-in"
                  >
                    <img
                      src={imgSrc}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition" />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-slate-950/75 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1.5 rounded-full border border-white/15 opacity-90 group-hover:opacity-100 transition">
                      <svg className="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0zM11 8v6M8 11h6" />
                      </svg>
                      Zoom
                    </span>
                  </button>

                  {/* Card Copy */}
                  <div className="p-6">
                    <h3 className="font-heading text-lg font-bold text-white mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Optional CTA on Communal Card */}
                {item.ctaAction === 'communal' && item.ctaLabel && (
                  <div className="px-6 pb-6 pt-1">
                    <button
                      type="button"
                      onClick={onNavigateCommunal}
                      className="w-full inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm px-5 py-3 rounded-full shadow-md shadow-teal-500/20 transition cursor-pointer"
                    >
                      {item.ctaLabel}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-800">
              <div>
                <h3 id="lightbox-title" className="font-heading font-bold text-white text-lg">
                  {selectedItem.title}
                </h3>
                <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                  {selectedItem.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition shrink-0"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-3 bg-black flex items-center justify-center">
              <img
                src={resolveAssetPath(selectedItem.image)}
                alt={selectedItem.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
            {selectedItem.ctaAction === 'communal' && selectedItem.ctaLabel && (
              <div className="px-5 py-3.5 bg-slate-900 border-t border-slate-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedItem(null);
                    onNavigateCommunal();
                  }}
                  className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm px-5 py-2.5 rounded-full transition"
                >
                  {selectedItem.ctaLabel}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
