import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  Download,
  FileText,
  ArrowRight,
  Check,
  DraftingCompass,
} from 'lucide-react';
import Lightbox from '../common/Lightbox';
import {
  getLeftShowcaseImage,
  getRightShowcaseImage,
} from '../products/ProductShowcaseRow';
import { getTechnicalDrawingsForProduct } from '../products/TechnicalDrawings';
import { getBrochureForProduct } from '../../data/caseStudies';

const TECHNICAL_TABS = [
  { id: 'elevations', label: 'System Elevations' },
  { id: 'combinations', label: 'System Combinations' },
  { id: 'drawings', label: 'Technical Drawings' },
  { id: 'cross-sections', label: 'Profile Cross-Sections' },
  { id: 'features', label: 'Product Features' },
  { id: 'specifications', label: 'Technical Specifications' },
];

export default function TechnicalShowcase({ products = [], projectName }) {
  const [selectedProductIdx, setSelectedProductIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('elevations');
  const [lightboxState, setLightboxState] = useState({
    open: false,
    images: [],
    index: 0,
  });

  const activeProduct = products[selectedProductIdx] || null;

  const productAssets = useMemo(() => {
    if (!activeProduct) return null;
    const leftImg = getLeftShowcaseImage(activeProduct) || activeProduct.mainImage;
    const rightImg = getRightShowcaseImage(activeProduct) || activeProduct.images?.[1] || null;
    const drawings = getTechnicalDrawingsForProduct(activeProduct.id) || [];
    const brochure = getBrochureForProduct(activeProduct);
    return { leftImg, rightImg, drawings, brochure };
  }, [activeProduct]);

  const openLightbox = (images, index = 0) => {
    const valid = images.filter((img) => img && img.src);
    if (!valid.length) return;
    setLightboxState({
      open: true,
      images: valid,
      index: Math.min(index, valid.length - 1),
    });
  };

  if (!products.length) {
    return (
      <section
        id="technical-specifications"
        aria-labelledby="engineering-heading"
        className="py-6 sm:py-8 bg-[#F7F7F7] border-y border-[#E2E2E2]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3.5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF393B]" />
              <span className="text-[11px] font-display uppercase tracking-[0.18em] font-semibold text-[#666666]">
                Technical Specifications &amp; Engineering
              </span>
            </div>
            <h2
              id="engineering-heading"
              className="text-xl sm:text-3xl font-display font-light tracking-tight text-[#171717] leading-tight"
            >
              Engineering Behind the Design
            </h2>
          </div>

          <div className="bg-white border border-black/10 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3 max-w-2xl">
              <DraftingCompass className="w-5 h-5 text-[#FF393B] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#5F5F5F] leading-relaxed font-display font-light">
                Technical drawings, system elevations, profile cross-sections and downloadable specifications for {projectName} will appear here once systems are added.
              </p>
            </div>
            <Link to="/products" className="btn-aarpu-secondary shrink-0 whitespace-nowrap">
              View Catalogue
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const elevationImages = [
    productAssets?.leftImg
      ? {
          src: productAssets.leftImg,
          title: `${activeProduct.name} — System Elevation`,
          subtitle: `${projectName} · Architectural elevation view`,
        }
      : null,
  ].filter(Boolean);

  const combinationImages = [
    productAssets?.rightImg
      ? {
          src: productAssets.rightImg,
          title: `${activeProduct.name} — System Combination`,
          subtitle: `${projectName} · Profile and configuration reference`,
        }
      : null,
  ].filter(Boolean);

  const imageDrawings = (productAssets?.drawings || []).filter((d) => Boolean(d.image));
  const drawingLightboxImages = imageDrawings.map((d) => ({
    src: d.image,
    title: `${activeProduct.name} — ${d.title}`,
    subtitle: d.subtitle,
  }));

  const specEntries = Object.entries(activeProduct.technicalCharacteristics || {});

  return (
    <section
      id="technical-specifications"
      aria-labelledby="engineering-heading"
      className="py-6 sm:py-8 bg-[#F7F7F7] border-y border-[#E2E2E2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3.5 sm:space-y-4">
        {/* Heading & PDF Action */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5"
        >
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF393B]" />
              <span className="text-[10px] sm:text-[11px] font-display uppercase tracking-[0.18em] font-semibold text-[#666666]">
                Technical Specifications &amp; Engineering
              </span>
            </div>
            <h2
              id="engineering-heading"
              className="text-xl sm:text-3xl font-display font-light tracking-tight text-[#171717] leading-tight"
            >
              Engineering Behind the Design
            </h2>
          </div>

          {productAssets?.brochure && (
            <a
              href={productAssets.brochure.url}
              download={productAssets.brochure.fileName}
              className="btn-aarpu-primary shrink-0 self-start sm:self-auto whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          )}
        </motion.div>

        {/* Product Selector Tabs */}
        {products.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {products.map((prod, idx) => {
              const selected = idx === selectedProductIdx;
              return (
                <button
                  key={prod.slug}
                  type="button"
                  onClick={() => setSelectedProductIdx(idx)}
                  className={`px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-xs font-display uppercase tracking-[0.04em] rounded-lg border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#FF393B] text-white border-[#FF393B] font-semibold'
                      : 'bg-white text-[#5F5F5F] border-black/10 hover:border-[#FF393B] hover:text-[#171717] font-medium'
                  }`}
                >
                  {prod.name}
                </button>
              );
            })}
          </motion.div>
        )}

        {/* 6 Technical Category Tabs */}
        <motion.div
          role="tablist"
          aria-label="Technical documentation categories"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar border-b border-[#E2E2E2] pb-px"
        >
          {TECHNICAL_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-2 text-[11px] sm:text-[13px] font-display uppercase tracking-[0.05em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#171717] font-bold'
                    : 'text-[#666666] font-normal hover:text-[#FF393B]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#FF393B]" />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Active Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeProduct.slug}-${activeTab}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="group/panel relative overflow-hidden bg-white border border-black/10 hover:border-[#FF393B]/70 rounded-xl p-3.5 sm:p-5 shadow-xs hover:shadow-md transition-all duration-300"
          >
            {/* Active Product Reference Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#EEEEEE]">
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="text-sm sm:text-lg font-display font-bold text-[#171717]">
                  {activeProduct.name}
                </h3>
                <span className="text-[11px] sm:text-xs font-display uppercase tracking-[0.08em] text-[#666666] font-medium">
                  · {activeProduct.category}
                </span>
              </div>
              <Link
                to={`/products/${activeProduct.slug}`}
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-display font-bold uppercase tracking-[0.05em] text-[#171717] hover:text-[#FF393B] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Product</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </Link>
            </div>

            {/* 1. System Elevations — Compact Profile Cross-Sections style */}
            {activeTab === 'elevations' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 items-center">
                {elevationImages[0] ? (
                  <button
                    type="button"
                    onClick={() => openLightbox(elevationImages, 0)}
                    className="group relative overflow-hidden border border-[#E2E2E2] hover:border-[#FF393B] rounded-lg p-3 text-left bg-white transition-all duration-300 cursor-pointer hover:shadow-md"
                  >
                    <div className="bg-white border border-[#EEEEEE] rounded-md p-2 h-40 sm:h-44 flex items-center justify-center relative overflow-hidden transition-all duration-300">
                      <img
                        src={elevationImages[0].src}
                        alt={elevationImages[0].title}
                        loading="lazy"
                        className="max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="pt-2.5 flex items-center justify-between gap-2">
                      <span className="text-xs font-display font-semibold text-[#171717] group-hover:text-[#FF393B] transition-colors">
                        System Elevation
                      </span>
                      <Maximize2 className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#FF393B] transition-colors shrink-0" />
                    </div>
                    <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
                  </button>
                ) : (
                  <p className="text-xs text-[#5F5F5F]">No elevation visual available.</p>
                )}

                <div className="md:col-span-2 space-y-1.5">
                  <h4 className="text-sm sm:text-base font-display font-bold text-[#171717]">
                    Architectural Elevation Reference
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5F5F5F] leading-relaxed font-display font-light">
                    {activeProduct.shortDescription}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#767676] font-display font-light">
                    Click the elevation card to inspect full-resolution sightline alignment in zoom view.
                  </p>
                </div>
              </div>
            )}

            {/* 2. System Combinations — Compact Profile Cross-Sections style */}
            {activeTab === 'combinations' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 items-center">
                {combinationImages[0] ? (
                  <button
                    type="button"
                    onClick={() => openLightbox(combinationImages, 0)}
                    className="group relative overflow-hidden border border-[#E2E2E2] hover:border-[#FF393B] rounded-lg p-3 text-left bg-white transition-all duration-300 cursor-pointer hover:shadow-md"
                  >
                    <div className="bg-white border border-[#EEEEEE] rounded-md p-2 h-40 sm:h-44 flex items-center justify-center relative overflow-hidden transition-all duration-300">
                      <img
                        src={combinationImages[0].src}
                        alt={combinationImages[0].title}
                        loading="lazy"
                        className="max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="pt-2.5 flex items-center justify-between gap-2">
                      <span className="text-xs font-display font-semibold text-[#171717] group-hover:text-[#FF393B] transition-colors">
                        System Combination
                      </span>
                      <Maximize2 className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#FF393B] transition-colors shrink-0" />
                    </div>
                    <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
                  </button>
                ) : (
                  <p className="text-xs text-[#5F5F5F]">No system combination visual available.</p>
                )}

                <div className="md:col-span-2 space-y-1.5">
                  <h4 className="text-sm sm:text-base font-display font-bold text-[#171717]">
                    Modular Configuration Options
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5F5F5F] leading-relaxed font-display font-light">
                    Innovative collection enabling multiple sliding, fixed and operable configurations using shared Aarpu profiles.
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#767676] font-display font-light">
                    Click the combination card to view full-resolution details.
                  </p>
                </div>
              </div>
            )}

            {/* 3. Technical Drawings — Compact Profile Cross-Sections style */}
            {activeTab === 'drawings' && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3.5">
                {productAssets.drawings.map((item, idx) => {
                  const DrawingComp = item.Component;
                  const imageIdx = imageDrawings.findIndex(
                    (d) => d.subtitle === item.subtitle && d.image === item.image
                  );
                  return (
                    <div
                      key={`${item.title}-${idx}`}
                      className="group/item relative overflow-hidden bg-white border border-[#E2E2E2] rounded-lg p-2.5 sm:p-3 hover:border-[#FF393B] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                    >
                      <div
                        className={`bg-white border border-[#EEEEEE] rounded-md p-2 h-32 sm:h-44 flex items-center justify-center relative overflow-hidden transition-all duration-300 ${
                          item.image ? 'cursor-pointer' : ''
                        }`}
                        onClick={() => {
                          if (item.image && imageIdx >= 0) {
                            openLightbox(drawingLightboxImages, imageIdx);
                          }
                        }}
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={`${activeProduct.name} ${item.subtitle}`}
                            loading="lazy"
                            className="max-h-full w-auto max-w-full object-contain group-hover/item:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full max-w-[180px]">
                            {DrawingComp && <DrawingComp />}
                          </div>
                        )}
                      </div>
                      <div className="pt-2 mt-2 border-t border-[#F0F0F0] flex items-center justify-between gap-1.5 text-[11px] sm:text-xs font-display font-semibold text-[#171717] group-hover/item:text-[#FF393B] transition-colors">
                        <span className="truncate">{item.subtitle}</span>
                        <Maximize2 className="w-3 h-3 text-[#666666] group-hover/item:text-[#FF393B] shrink-0 transition-colors" />
                      </div>
                      <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover/item:w-full transition-all duration-500 ease-out" />
                    </div>
                  );
                })}
              </div>
            )}

            {/* 4. Profile Cross-Sections */}
            {activeTab === 'cross-sections' && (
              <div className="space-y-3">
                {imageDrawings.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3.5">
                    {imageDrawings.map((item, idx) => (
                      <button
                        key={item.image}
                        type="button"
                        onClick={() => openLightbox(drawingLightboxImages, idx)}
                        className="group relative overflow-hidden border border-[#E2E2E2] hover:border-[#FF393B] hover:shadow-md rounded-lg p-2.5 sm:p-3 text-left bg-white transition-all duration-300 cursor-pointer"
                      >
                        <div className="bg-white border border-[#EEEEEE] rounded-md p-2 h-32 sm:h-44 flex items-center justify-center relative overflow-hidden transition-all duration-300">
                          <img
                            src={item.image}
                            alt={`${activeProduct.name} cross-section ${item.subtitle}`}
                            loading="lazy"
                            className="max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="pt-2 flex items-center justify-between gap-1.5">
                          <span className="text-[11px] sm:text-xs font-display font-semibold text-[#171717] group-hover:text-[#FF393B] truncate transition-colors">
                            {item.subtitle}
                          </span>
                          <Maximize2 className="w-3 h-3 text-[#666666] group-hover:text-[#FF393B] transition-colors shrink-0" />
                        </div>
                        <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-[#5F5F5F] leading-relaxed font-display font-light">
                    Profile cross-section schematics for {activeProduct.name} are available in the Technical Drawings tab and downloadable brochure below.
                  </p>
                )}

                {productAssets?.brochure && (
                  <div className="pt-2.5 border-t border-[#EEEEEE] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[11px] sm:text-xs text-[#5F5F5F] font-display font-normal">
                      <FileText className="w-3.5 h-3.5 text-[#FF393B] shrink-0" />
                      <span className="break-all">{productAssets.brochure.fileName}</span>
                    </div>
                    <a
                      href={productAssets.brochure.url}
                      download={productAssets.brochure.fileName}
                      className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-display font-bold uppercase tracking-[0.05em] text-[#171717] hover:text-[#FF393B] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* 5. Product Features */}
            {activeTab === 'features' && (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                {(activeProduct.features || []).map((feature) => (
                  <div
                    key={feature}
                    className="group/feat relative overflow-hidden flex items-center gap-2 p-2.5 sm:p-3 rounded-lg border border-[#E2E2E2] hover:border-[#FF393B] bg-[#F7F7F7] hover:bg-white transition-all duration-300"
                  >
                    <Check className="w-3.5 h-3.5 text-[#FF393B] shrink-0" />
                    <span className="text-[11px] sm:text-sm font-display font-medium text-[#171717] leading-snug">
                      {feature}
                    </span>
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF393B] group-hover/feat:w-full transition-all duration-500 ease-out" />
                  </div>
                ))}
              </div>
            )}

            {/* 6. Technical Specifications */}
            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                {specEntries.map(([label, value]) => (
                  <div
                    key={label}
                    className="py-2 sm:py-2.5 border-b border-[#EEEEEE] flex items-center justify-between gap-3"
                  >
                    <span className="text-[11px] sm:text-[13px] font-display font-medium text-[#5F5F5F]">
                      {label}
                    </span>
                    <span className="text-xs sm:text-sm font-display font-bold text-[#171717] text-right tabular-nums">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover/panel:w-full transition-all duration-500 ease-out" />
          </motion.div>
        </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox
        isOpen={lightboxState.open}
        onClose={() => setLightboxState((prev) => ({ ...prev, open: false }))}
        images={lightboxState.images}
        currentIndex={lightboxState.index}
        onIndexChange={(idx) => setLightboxState((prev) => ({ ...prev, index: idx }))}
        enableZoom
        showCaption
      />
    </section>
  );
}
