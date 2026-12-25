import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Compass,
  Layers,
  Building2,
  FileText,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import AarpuLogoWatermark from '../components/common/AarpuLogoWatermark';
import { PRODUCTS } from '../data/products';
import { PROJECTS_DATA } from '../constants/projectsData';

const MAIN_PAGES = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products Catalogue', path: '/products' },
  { label: 'Portfolio & Projects', path: '/portfolio' },
  { label: 'Contact & Consultation', path: '/contact' },
];

const INFO_PAGES = [
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
];

export default function Sitemap() {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://aarpu.com';

  const projectLinks = PROJECTS_DATA.map((proj) => ({
    label: proj.title,
    meta: proj.location,
    path: proj.projectRoute || (proj.productSlug ? `/products/${proj.productSlug}` : '/portfolio'),
  }));

  return (
    <>
      <SEO
        title="Sitemap | Aarpu Architectural Aluminium"
        description="Browse the complete directory of pages, aluminium window and door systems, and architectural projects on Aarpu."
        canonicalUrl={`${origin}/sitemap`}
      />

      <main className="pt-20 sm:pt-24 bg-white text-[#171717] min-h-screen w-full overflow-x-hidden">
        {/* Full-bleed Header Band */}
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
                Sitemap
              </h1>
              <p className="text-xs sm:text-sm md:text-[15px] text-[#5F5F5F] font-display font-light leading-relaxed">
                Complete directory of Aarpu pages, engineered aluminium systems and architectural projects.
              </p>
            </div>

            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-display font-bold uppercase tracking-[0.1em] text-[#171717] hover:text-[#FF393B] transition-colors shrink-0"
            >
              <span>XML Sitemap</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Unclipped Responsive Watermark Band */}
          <div className="w-full flex justify-end mt-4 sm:mt-3 pointer-events-none select-none">
            <AarpuLogoWatermark
              text="SITEMAP"
              immediate
              positionClassName="relative"
              sizeClassName="text-[clamp(2.1rem,11vw,7.75rem)]"
              trackingClassName="tracking-[0.06em]"
              leadingClassName="leading-[0.88]"
              colorClassName="text-[#FF393B]/[0.10]"
            />
          </div>
        </header>

        {/* Edge-to-Edge Architectural Grid */}
        <section className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-px bg-[#E2E2E2] border-b border-[#E2E2E2]">
          {/* 01 Main Pages (Dark Accent Tile) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 group relative overflow-hidden bg-[#171717] text-white p-5 sm:p-7 lg:p-9 flex flex-col justify-between gap-6"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-[#FF393B] flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-display font-light text-white/15 tabular-nums">
                01
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-display font-bold">Main Pages</h2>
              <ul className="divide-y divide-white/10">
                {MAIN_PAGES.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="py-2.5 flex items-center justify-between text-xs sm:text-sm font-display text-white/85 hover:text-[#FF393B] transition-colors group/link"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
          </motion.article>

          {/* 02 Products & Systems */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 group relative overflow-hidden bg-white hover:bg-[#FFF8F8] p-5 sm:p-7 lg:p-9 flex flex-col justify-between gap-6 transition-colors duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#FF393B]/[0.07] border border-[#FF393B]/20 text-[#FF393B] flex items-center justify-center group-hover:bg-[#FF393B] group-hover:text-white transition-colors">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-display font-light text-[#EAEAEA] group-hover:text-[#FF393B]/55 tabular-nums transition-colors">
                02
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-display font-bold text-[#171717] group-hover:text-[#FF393B] transition-colors">
                Systems &amp; Products
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 divide-y divide-[#EFEFEF]">
                {PRODUCTS.map((prod) => (
                  <li key={prod.slug}>
                    <Link
                      to={`/products/${prod.slug}`}
                      className="py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm font-display text-[#5F5F5F] hover:text-[#FF393B] transition-colors group/link"
                    >
                      <span className="truncate">{prod.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
          </motion.article>

          {/* 03 Projects & Portfolio */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 group relative overflow-hidden bg-white hover:bg-[#FFF8F8] p-5 sm:p-7 lg:p-9 flex flex-col justify-between gap-6 transition-colors duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#FF393B]/[0.07] border border-[#FF393B]/20 text-[#FF393B] flex items-center justify-center group-hover:bg-[#FF393B] group-hover:text-white transition-colors">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-display font-light text-[#EAEAEA] group-hover:text-[#FF393B]/55 tabular-nums transition-colors">
                03
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-display font-bold text-[#171717] group-hover:text-[#FF393B] transition-colors">
                Portfolio &amp; Featured Projects
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 divide-y divide-[#EFEFEF]">
                {projectLinks.map((proj) => (
                  <li key={`${proj.label}-${proj.path}`}>
                    <Link
                      to={proj.path}
                      className="py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm font-display text-[#5F5F5F] hover:text-[#FF393B] transition-colors group/link"
                    >
                      <span className="truncate">
                        {proj.label}
                        {proj.meta ? (
                          <span className="text-[11px] text-[#9A9A9A] ml-1.5">· {proj.meta}</span>
                        ) : null}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
          </motion.article>

          {/* 04 Policies */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2 lg:col-span-4 group relative overflow-hidden bg-white hover:bg-[#FFF8F8] p-5 sm:p-7 lg:p-9 flex flex-col justify-between gap-6 transition-colors duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#FF393B]/[0.07] border border-[#FF393B]/20 text-[#FF393B] flex items-center justify-center group-hover:bg-[#FF393B] group-hover:text-white transition-colors">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-display font-light text-[#EAEAEA] group-hover:text-[#FF393B]/55 tabular-nums transition-colors">
                04
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-display font-bold text-[#171717] group-hover:text-[#FF393B] transition-colors">
                Policies &amp; XML
              </h2>
              <ul className="divide-y divide-[#EFEFEF]">
                {INFO_PAGES.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="py-2.5 flex items-center justify-between text-xs sm:text-sm font-display text-[#5F5F5F] hover:text-[#FF393B] transition-colors group/link"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 flex items-center justify-between text-xs sm:text-sm font-display text-[#5F5F5F] hover:text-[#FF393B] transition-colors group/link"
                  >
                    <span>sitemap.xml</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
          </motion.article>
        </section>
      </main>
    </>
  );
}
