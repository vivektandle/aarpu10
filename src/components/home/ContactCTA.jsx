import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AarpuLogoWatermark from '../common/AarpuLogoWatermark';

export default function ContactCTA({ onOpenQuoteModal }) {
  return (
    <section className="w-full pt-8 sm:pt-10 md:pt-12 pb-3 sm:pb-4 px-3 sm:px-4 md:px-5 bg-white border-t border-[#E2E2E2] relative overflow-hidden text-[#171717]">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-4xl mx-auto text-center relative z-10 space-y-2.5 sm:space-y-3"
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-light tracking-tight text-[#171717] leading-tight w-full">
          Ready to Elevate Your Architectural Vision<span className="question-mark-standard">?</span>
        </h2>

        <p className="text-[#5F5F5F] text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-sans text-justify sm:text-center">
          Connect with Aarpu system engineers for custom CAD profiles, thermal calculation data and personalized technical consultations.
        </p>

        <div className="flex items-center justify-center pt-1">
          <button
            type="button"
            onClick={onOpenQuoteModal}
            className="btn-aarpu-primary text-xs py-2 px-5 font-display font-bold uppercase tracking-wider shadow-xs hover:scale-105 transition-transform cursor-pointer inline-flex items-center gap-2"
          >
            <span>Request Specification Package</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </motion.div>

      {/* Architectural AARPU bottom signature strip — always fully visible on mobile & desktop */}
      <div className="w-full max-w-7xl mx-auto mt-5 sm:mt-6 flex justify-center sm:justify-end pointer-events-none select-none">
        <AarpuLogoWatermark
          positionClassName="relative"
          sizeClassName="text-[clamp(2.4rem,10vw,6.75rem)]"
          trackingClassName="tracking-[0.18em]"
          leadingClassName="leading-[0.88]"
          colorClassName="text-[#FF393B]/[0.09]"
        />
      </div>
    </section>
  );
}
