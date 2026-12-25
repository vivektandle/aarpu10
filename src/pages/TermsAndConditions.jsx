import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Layers,
  FileSpreadsheet,
  Copyright,
  Globe,
  Shield,
  Scale,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import AarpuLogoWatermark from '../components/common/AarpuLogoWatermark';
import { COMPANY_INFO } from '../constants/companyData';

const TERMS_SECTIONS = [
  {
    number: '01',
    title: 'Acceptance of Terms',
    icon: CheckCircle2,
    colSpan: 'md:col-span-1 lg:col-span-5',
    text: 'By accessing the website of Aarpu Windows and Door LLP (“Aarpu”), you agree to comply with these Terms and Conditions and applicable laws in India. If you disagree with any term, please discontinue use of this website.',
  },
  {
    number: '02',
    title: 'Product & Technical Data',
    icon: Layers,
    colSpan: 'md:col-span-1 lg:col-span-7',
    dark: true,
    text: 'Specifications, CAD references, finishes, brochures and project visuals are published for general architectural reference. Final dimensions, wind-load calculations, glazing thickness and hardware are confirmed strictly via project-specific engineering review and approved shop drawings.',
  },
  {
    number: '03',
    title: 'Quotations & Orders',
    icon: FileSpreadsheet,
    colSpan: 'md:col-span-1 lg:col-span-4',
    text: 'Website enquiries, emails or phone calls do not constitute binding orders. Written quotations remain valid only for the period stated on the quotation. Production and installation timelines depend on final site measurements, approved drawings and commercial terms.',
  },
  {
    number: '04',
    title: 'Intellectual Property',
    icon: Copyright,
    colSpan: 'md:col-span-1 lg:col-span-4',
    text: 'All original content—including Aarpu branding, logo, technical drawings, brochures, photography and layout design—is owned by Aarpu Windows and Door LLP or its licensors and may not be reproduced or redistributed without prior written consent.',
  },
  {
    number: '05',
    title: 'Third-Party Links',
    icon: Globe,
    colSpan: 'md:col-span-1 lg:col-span-4',
    text: 'This website may reference external websites or embedded services such as maps. Aarpu does not control and is not responsible for third-party content, availability or policies.',
  },
  {
    number: '06',
    title: 'Warranties & Liability',
    icon: Shield,
    colSpan: 'md:col-span-1 lg:col-span-7',
    text: 'Product warranties apply solely as stated in the formal signed contract and warranty certificate issued per project, subject to authorized installation and maintenance. Aarpu is not liable for indirect or consequential loss arising from general website content or temporary downtime.',
  },
  {
    number: '07',
    title: 'Updates & Governing Law',
    icon: Scale,
    colSpan: 'md:col-span-2 lg:col-span-5',
    text: 'These terms may be revised periodically without prior notice; continued use constitutes acceptance. They are governed by the laws of India, under the exclusive jurisdiction of the courts in Bangalore, Karnataka.',
  },
];

export default function TermsAndConditions() {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://aarpu-architecture.com';

  return (
    <>
      <SEO
        title="Terms & Conditions | Aarpu Architectural Aluminium"
        description="Read the Terms and Conditions governing the use of Aarpu Windows and Door LLP's website, product specifications, brochures and project enquiries."
        canonicalUrl={`${origin}/terms-and-conditions`}
      />

      <main className="pt-20 sm:pt-24 bg-white text-[#171717] min-h-screen w-full overflow-x-hidden">
        {/* Full-bleed Header Band — No breadcrumbs, no "Legal" label */}
        <header className="relative w-full bg-[#FAFAFA] border-b border-[#E2E2E2] px-5 sm:px-8 lg:px-12 pt-8 sm:pt-11 pb-3 sm:pb-4 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="h-[3px] w-10 bg-[#FF393B]" />
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-light tracking-tight text-[#171717] leading-[1.05]">
                Terms &amp; Conditions
              </h1>
              <p className="text-xs sm:text-sm md:text-[15px] text-[#5F5F5F] font-display font-light leading-relaxed">
                Guidelines governing website usage, architectural reference specifications and project enquiries with Aarpu.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-display uppercase tracking-[0.14em] text-[#666666] shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#FF393B]" />
              <span>Updated December 2026</span>
            </div>
          </motion.div>

          {/* Unclipped Responsive Watermark Band */}
          <div className="w-full flex justify-end mt-4 sm:mt-3 pointer-events-none select-none">
            <AarpuLogoWatermark
              text="TERMS"
              immediate
              positionClassName="relative"
              sizeClassName="text-[clamp(2.25rem,11vw,7.75rem)]"
              trackingClassName="tracking-[0.08em]"
              leadingClassName="leading-[0.88]"
              colorClassName="text-[#FF393B]/[0.10]"
            />
          </div>
        </header>

        {/* Edge-to-Edge Architectural Bento Grid */}
        <section className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-px bg-[#E2E2E2] border-b border-[#E2E2E2]">
          {TERMS_SECTIONS.map((section, idx) => {
            const Icon = section.icon;
            const isDark = Boolean(section.dark);
            return (
              <motion.article
                key={section.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${section.colSpan} group relative overflow-hidden p-5 sm:p-7 lg:p-9 flex flex-col justify-between gap-6 transition-colors duration-300 ${
                  isDark
                    ? 'bg-[#171717] text-white hover:bg-[#1F1F1F]'
                    : 'bg-white text-[#171717] hover:bg-[#FFF8F8]'
                }`}
              >
                {/* Top Row: Icon & Number */}
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                      isDark
                        ? 'bg-white/10 border-white/15 text-[#FF393B] group-hover:bg-[#FF393B] group-hover:text-white group-hover:border-[#FF393B]'
                        : 'bg-[#FF393B]/[0.07] border-[#FF393B]/20 text-[#FF393B] group-hover:bg-[#FF393B] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <span
                    className={`text-3xl sm:text-4xl lg:text-5xl font-display font-light leading-none tabular-nums select-none transition-all duration-300 group-hover:-translate-y-0.5 ${
                      isDark
                        ? 'text-white/15 group-hover:text-[#FF393B]/70'
                        : 'text-[#EAEAEA] group-hover:text-[#FF393B]/55'
                    }`}
                  >
                    {section.number}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="space-y-2 max-w-2xl">
                  <h2
                    className={`text-base sm:text-lg lg:text-xl font-display font-bold tracking-tight transition-colors duration-300 ${
                      isDark
                        ? 'text-white group-hover:text-[#FF393B]'
                        : 'text-[#171717] group-hover:text-[#FF393B]'
                    }`}
                  >
                    {section.title}
                  </h2>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed font-display font-light ${
                      isDark ? 'text-white/80' : 'text-[#5F5F5F]'
                    }`}
                  >
                    {section.text}
                  </p>
                </div>

                {/* Red Accent Sweep Edges */}
                <span className="absolute top-0 left-0 w-[3px] h-0 bg-[#FF393B] group-hover:h-full transition-all duration-500 ease-out" />
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
              </motion.article>
            );
          })}
        </section>

        {/* Edge-to-Edge Contact & Switch Band */}
        <footer className="w-full grid grid-cols-1 lg:grid-cols-12 gap-px bg-[#E2E2E2]">
          <div className="lg:col-span-7 bg-[#FAFAFA] px-5 sm:px-8 lg:px-12 py-6 sm:py-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm font-display text-[#5F5F5F]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FF393B] shrink-0" />
              <span>Bangalore, India</span>
            </span>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="inline-flex items-center gap-2 hover:text-[#FF393B] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#FF393B] shrink-0" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-2 hover:text-[#FF393B] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#FF393B] shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-px bg-[#E2E2E2]">
            <Link
              to="/privacy-policy"
              className="group relative overflow-hidden bg-white hover:bg-[#FFF8F8] px-4 sm:px-6 py-5 sm:py-7 flex items-center justify-between gap-2 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.06em] text-[#171717] hover:text-[#FF393B] transition-colors"
            >
              <span className="truncate">Privacy Policy</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
            </Link>

            <Link
              to="/contact"
              className="group relative overflow-hidden bg-[#FF393B] hover:bg-[#D92F32] px-4 sm:px-6 py-5 sm:py-7 flex items-center justify-between gap-2 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.06em] text-white transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </footer>
      </main>
    </>
  );
}
