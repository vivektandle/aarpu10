import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';

export default function Lightbox({
  isOpen,
  onClose,
  images = [],
  currentIndex = 0,
  onIndexChange,
  enableZoom = false,
  showCaption = false,
}) {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setIsZoomed(false);
  }, [currentIndex, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (images.length > 1) {
        if (e.key === 'ArrowLeft') {
          onIndexChange((currentIndex - 1 + images.length) % images.length);
        }
        if (e.key === 'ArrowRight') {
          onIndexChange((currentIndex + 1) % images.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, images.length, onClose, onIndexChange]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];
  const imgSrc = typeof currentImage === 'string' ? currentImage : currentImage?.src || currentImage;
  const imgTitle = typeof currentImage === 'object' ? currentImage?.title : '';
  const imgSubtitle = typeof currentImage === 'object' ? currentImage?.subtitle : '';
  const imgAlt = imgTitle || imgSubtitle || 'Technical CAD Drawing';

  const handlePrev = (e) => {
    e.stopPropagation();
    onIndexChange((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    onIndexChange((currentIndex + 1) % images.length);
  };

  const toggleZoom = (e) => {
    e.stopPropagation();
    setIsZoomed((prev) => !prev);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        onClick={onClose}
      >
        {/* Top controls */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 z-20">
          {enableZoom && (
            <button
              onClick={toggleZoom}
              aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white text-[#171717] shadow-lg flex items-center justify-center transition-all cursor-pointer border border-black/10"
            >
              {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close image viewer"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white text-[#171717] shadow-lg flex items-center justify-center transition-all cursor-pointer border border-black/10"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Prev / Next navigation for multi-image lightbox */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white text-[#171717] shadow-lg flex items-center justify-center transition-all z-20 cursor-pointer border border-black/10"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white text-[#171717] shadow-lg flex items-center justify-center transition-all z-20 cursor-pointer border border-black/10"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </>
        )}

        {/* Image Card Container */}
        <motion.div
          key={currentIndex}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className={`${
            showCaption
              ? 'max-w-5xl w-full max-h-[88vh] flex flex-col'
              : 'max-w-xl sm:max-w-2xl md:max-w-3xl max-h-[70vh] flex items-center justify-center'
          } rounded-2xl overflow-hidden bg-white p-3 sm:p-5 shadow-2xl border border-black/10 relative`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="overflow-auto flex items-center justify-center w-full max-h-[72vh]">
            <img
              src={imgSrc}
              alt={imgAlt}
              onClick={enableZoom ? toggleZoom : undefined}
              className={`w-auto h-auto max-w-full object-contain rounded-lg transition-transform duration-300 ${
                showCaption ? 'max-h-[70vh]' : 'max-h-[55vh] sm:max-h-[60vh]'
              } ${enableZoom ? (isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in') : ''}`}
            />
          </div>
          {showCaption && (imgTitle || imgSubtitle) && (
            <div className="pt-3 mt-3 border-t border-[#EEEEEE] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-left">
              <div>
                {imgTitle && <p className="text-sm font-display font-bold text-[#171717]">{imgTitle}</p>}
                {imgSubtitle && <p className="text-xs text-[#5F5F5F]">{imgSubtitle}</p>}
              </div>
              {images.length > 1 && (
                <span className="text-xs font-display font-medium text-[#666666] tabular-nums shrink-0">
                  {currentIndex + 1} / {images.length}
                </span>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
