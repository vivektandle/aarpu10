import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import Lightbox from '../common/Lightbox';

export default function ProjectGallerySection({
  items = [],
  projectName,
}) {
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Deduplicate identical image paths so every unique project photo appears cleanly once
  const galleryItems = useMemo(() => {
    const seen = new Set();
    return items.filter((item) => {
      if (seen.has(item.src)) return false;
      seen.add(item.src);
      return true;
    });
  }, [items]);

  const lightboxImages = galleryItems.map((item) => ({
    src: item.src,
    title: item.alt || projectName,
    subtitle: [item.category, item.caption].filter(Boolean).join(' · '),
  }));

  return (
    <section
      id="installation-gallery"
      aria-labelledby="gallery-heading"
      className="py-6 sm:py-8 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end justify-between gap-2"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF393B]" />
              <span className="text-[10px] sm:text-[11px] font-display uppercase tracking-[0.18em] font-semibold text-[#666666]">
                Project Installation Gallery
              </span>
            </div>
            <h2
              id="gallery-heading"
              className="text-xl sm:text-3xl font-display font-light tracking-tight text-[#171717] leading-tight"
            >
              A Closer Look at the Installation
            </h2>
          </div>
          {galleryItems.length > 0 && (
            <p className="text-[10px] sm:text-xs font-display uppercase tracking-[0.1em] text-[#666666] font-medium tabular-nums shrink-0">
              {galleryItems.length} {galleryItems.length === 1 ? 'Photo' : 'Photos'}
            </p>
          )}
        </motion.div>

        {/* Animated Responsive Grid (2 cols mobile, 4 cols desktop) — no filter tabs */}
        {galleryItems.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {galleryItems.map((item, idx) => (
              <motion.button
                key={item.id || `${item.src}-${idx}`}
                type="button"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                onClick={() => {
                  setLightboxIndex(idx);
                  setIsLightboxOpen(true);
                }}
                className="group relative overflow-hidden rounded-xl bg-[#F7F7F7] border border-black/10 shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer text-left aspect-[4/3]"
              >
                <img
                  src={item.src}
                  alt={item.alt || `${projectName} — ${item.category}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Top-right expand button sliding into view on hover */}
                <span className="absolute top-2.5 right-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 text-[#171717] flex items-center justify-center shadow-md opacity-0 -translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <Maximize2 className="w-3.5 h-3.5 text-[#FF393B]" />
                </span>

                {/* Smooth dark gradient & sliding caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-2.5 sm:p-3.5 pt-8">
                  <div className="transform translate-y-0.5 group-hover:translate-y-0 transition-transform duration-300 space-y-0.5">
                    <p className="text-[9px] sm:text-[10px] font-display uppercase tracking-[0.12em] text-white/85 font-medium truncate">
                      {item.category}
                    </p>
                    {item.caption && (
                      <p className="text-[11px] sm:text-xs font-display font-semibold text-white leading-tight line-clamp-1">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bottom red sweep accent line on hover */}
                <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
              </motion.button>
            ))}
          </div>
        )}
      </div>

      <Lightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
        enableZoom
        showCaption
      />
    </section>
  );
}
