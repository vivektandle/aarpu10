import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Database,
  Sparkles,
  Share2,
  Cookie,
  Lock,
  UserCheck,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import AarpuLogoWatermark from '../components/common/AarpuLogoWatermark';
import { COMPANY_INFO } from '../constants/companyData';

const PRIVACY_SECTIONS = [
  {
    number: '01',
    title: 'Overview',
    icon: ShieldCheck,
    colSpan: 'md:col-span-1 lg:col-span-7',
    dark: true,
    text: 'Aarpu Windows and Door LLP (“Aarpu”) respects your privacy and protects personal information shared while exploring our website, downloading brochures or requesting consultations.',
  },
  {
    number: '02',
    title: 'Information We Collect',
    icon: Database,
    colSpan: 'md:col-span-1 lg:col-span-5',
    text: 'When you submit an enquiry, quote request or brochure download form, we may collect your name, email, phone number, firm name, project location and requirements. Basic technical metadata (browser type, viewport, pages visited) may also be processed for site security and stability.',
  },
  {
    number: '03',
    title: 'How We Use It',
    icon: Sparkles,
    colSpan: 'md:col-span-1 lg:col-span-4',
    text: 'Information is used strictly to answer enquiries, share requested catalogues or CAD specifications, coordinate project consultations and improve our products. Aarpu never sells or rents personal contact details.',
  },
  {
    number: '04',
    title: 'Sharing & Providers',
    icon: Share2,
    colSpan: 'md:col-span-1 lg:col-span-4',
    text: 'Details may be shared only with authorized internal teams, project engineering partners or essential hosting and communication providers strictly as needed to fulfill your enquiry or meet compliance requirements.',
  },
  {
    number: '05',
    title: 'Cookies & Storage',
    icon: Cookie,
    colSpan: 'md:col-span-1 lg:col-span-4',
    text: 'We may use essential cookies and browser storage for smooth navigation, responsive preferences and embedded third-party features such as location maps. You may manage or disable cookies in your browser settings.',
  },
  {
    number: '06',
    title: 'Security & Retention',
    icon: Lock,
    colSpan: 'md:col-span-1 lg:col-span-5',
    text: 'Reasonable administrative and technical safeguards protect enquiry details from unauthorized access or misuse. Records are kept only as long as needed to support your enquiry or project documentation.',
  },
  {
    number: '07',
    title: 'Your Rights & Updates',
    icon: UserCheck,
    colSpan: 'md:col-span-2 lg:col-span-7',
    text: 'You may request access to, correction of or deletion of your submitted details using the contact information below. Any updates to this policy will be published directly on this page.',
  },
];

export default function PrivacyPolicy() {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://aarpu-architecture.com';

  return (
    <>
      <SEO
        title="Privacy Policy | Aarpu Architectural Aluminium"
        description="Learn how Aarpu Windows and Door LLP collects, uses and protects personal information shared through our website and enquiry forms."
        canonicalUrl={`${origin}/privacy-policy`}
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
                Privacy Policy
              </h1>
              <p className="text-xs sm:text-sm md:text-[15px] text-[#5F5F5F] font-display font-light leading-relaxed">
                How Aarpu Windows and Door LLP collects, safeguards and uses information shared through our website.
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
              text="PRIVACY"
              immediate
              positionClassName="relative"
              sizeClassName="text-[clamp(2.1rem,11vw,7.75rem)]"
              trackingClassName="tracking-[0.06em]"
              leadingClassName="leading-[0.88]"
              colorClassName="text-[#FF393B]/[0.10]"
            />
          </div>
        </header>

        {/* Edge-to-Edge Architectural Bento Grid */}
        <section className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-px bg-[#E2E2E2] border-b border-[#E2E2E2]">
          {PRIVACY_SECTIONS.map((section, idx) => {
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
              to="/terms-and-conditions"
              className="group relative overflow-hidden bg-white hover:bg-[#FFF8F8] px-4 sm:px-6 py-5 sm:py-7 flex items-center justify-between gap-2 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.06em] text-[#171717] hover:text-[#FF393B] transition-colors"
            >
              <span className="truncate">Terms &amp; Conditions</span>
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
