import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  ArrowDown,
  ArrowRight,
  Layers,
  Compass,
  Grid3X3,
  Maximize2,
  Package,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import TechnicalShowcase from '../components/projects/TechnicalShowcase';
import ProjectGallerySection from '../components/projects/ProjectGallerySection';
import AarpuLogoWatermark from '../components/common/AarpuLogoWatermark';
import NotFound from './NotFound';
import {
  getCaseStudyBySlug,
  getConfirmedProductsForProject,
} from '../data/caseStudies';

const HIGHLIGHT_ICONS = {
  Layers,
  Compass,
  Grid3X3,
  Maximize2,
};

export default function ProjectDetail() {
  const { projectSlug } = useParams();
  const project = getCaseStudyBySlug(projectSlug);

  if (!project) {
    return <NotFound />;
  }

  const confirmedProducts = getConfirmedProductsForProject(project);
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://aarpu-architecture.com';
  const canonicalUrl = `${origin}${project.route}`;
  const ogImageUrl = project.seo.ogImage?.startsWith('http')
    ? project.seo.ogImage
    : `${origin}${project.seo.ogImage}`;

  const projectSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: `${origin}/portfolio`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.name,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'WebPage',
        name: project.seo.title,
        description: project.seo.description,
        url: canonicalUrl,
        about: {
          '@type': 'Place',
          name: project.name,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Nanoli, Pune',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN',
          },
        },
        publisher: {
          '@type': 'Organization',
          name: 'Aarpu Windows and Door LLP',
        },
      },
    ],
  };

  const infoRows = [
    { label: 'Project Name', value: project.name },
    { label: 'Location', value: project.location },
    { label: 'Project Category', value: project.category },
    confirmedProducts.length > 0
      ? {
          label: 'Products Used',
          value: confirmedProducts.map((p) => p.name).join(', '),
        }
      : null,
    project.scopeOfWork?.trim()
      ? { label: 'Scope of Work', value: project.scopeOfWork.trim() }
      : null,
    project.completionYear?.trim()
      ? { label: 'Completion Year', value: project.completionYear.trim() }
      : null,
  ].filter(Boolean);

  const handleScrollToSystems = (e) => {
    e.preventDefault();
    const el = document.getElementById('installed-systems');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SEO
        title={project.seo.title}
        description={project.seo.description}
        keywords={project.seo.keywords}
        canonicalUrl={canonicalUrl}
        type="article"
        ogImage={ogImageUrl}
        additionalSchema={projectSchema}
      />

      <main className="bg-white text-[#171717] overflow-x-hidden">
        {/* SECTION 1: PROJECT HERO — Project name, location below, no breadcrumb/description, small Explore button */}
        <section className="relative h-[62vh] sm:h-[70vh] lg:h-[74vh] min-h-[420px] max-h-[680px] w-full flex items-end overflow-hidden bg-neutral-900">
          <img
            src={project.heroImage}
            alt={`${project.name} symmetrical arrival court and glazed hall`}
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15 pointer-events-none" />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-6 sm:pb-9">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2 max-w-3xl"
            >
              <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-display font-bold tracking-tight leading-[1.03] text-white slide-text-white">
                {project.heroTitle}
              </h1>

              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display uppercase tracking-[0.12em] text-white/95 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#FF393B] shrink-0" />
                <span>{project.location}</span>
              </p>

              <div className="pt-1">
                <a
                  href="#installed-systems"
                  onClick={handleScrollToSystems}
                  className="inline-flex items-center gap-1.5 bg-[#FF393B] hover:bg-[#D92F32] text-white font-display font-semibold uppercase tracking-[0.06em] text-[10px] sm:text-xs px-3 py-1.5 sm:px-4 sm:py-2 rounded-md shadow-sm transition-colors"
                >
                  <span>Explore</span>
                  <ArrowDown className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: PROJECT OVERVIEW (Compact) */}
        <section
          aria-labelledby="overview-heading"
          className="relative overflow-hidden pt-6 sm:pt-8 pb-3 sm:pb-4 bg-white border-b border-[#E2E2E2]"
        >
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 space-y-1"
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#FF393B]" />
                <span className="text-[10px] sm:text-[11px] font-display uppercase tracking-[0.18em] font-semibold text-[#666666]">
                  Project Overview
                </span>
              </div>
              <h2
                id="overview-heading"
                className="text-xl sm:text-3xl font-display font-light tracking-tight text-[#171717] leading-tight"
              >
                {project.overview.heading}
              </h2>
            </motion.div>

            <div className="lg:col-span-7 text-[#5F5F5F] text-xs sm:text-sm md:text-[15px] leading-relaxed font-display font-light space-y-2 text-justify sm:text-left">
              {project.overview.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-3 sm:mt-4 flex justify-end pointer-events-none select-none">
            <AarpuLogoWatermark
              positionClassName="relative"
              sizeClassName="text-[clamp(2.1rem,7vw,5rem)]"
              trackingClassName="tracking-[0.16em]"
              leadingClassName="leading-[0.88]"
              colorClassName="text-[#FF393B]/[0.09]"
            />
          </div>
        </section>

        {/* SECTION 3: PROJECT DETAILS (Directly after Project Overview) */}
        <section
          aria-labelledby="project-info-heading"
          className="py-6 sm:py-8 bg-[#F7F7F7] border-b border-[#E2E2E2]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2"
            >
              <span className="w-2.5 h-2.5 bg-[#FF393B]" />
              <h2
                id="project-info-heading"
                className="text-[10px] sm:text-[11px] font-display uppercase tracking-[0.18em] font-semibold text-[#666666]"
              >
                Project Details
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-white border border-black/10 hover:border-[#FF393B] rounded-xl shadow-xs hover:shadow-md grid grid-cols-2 lg:grid-cols-3 overflow-hidden transition-all duration-300"
            >
              {infoRows.map((row, idx) => (
                <motion.div
                  key={row.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.1 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`px-3.5 py-3 sm:px-4 sm:py-3.5 space-y-0.5 border-[#EEEEEE] border-b ${
                    idx % 2 === 0 ? 'border-r lg:border-r' : 'lg:border-r'
                  } ${idx % 3 === 2 ? 'lg:border-r-0' : ''}`}
                >
                  <span className="block text-[9px] sm:text-[11px] font-display uppercase tracking-[0.1em] text-[#666666] font-medium">
                    {row.label}
                  </span>
                  <span className="block text-[11px] sm:text-sm font-display font-bold text-[#171717] leading-snug">
                    {row.value}
                  </span>
                </motion.div>
              ))}
              <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
            </motion.div>
          </div>
        </section>

        {/* SECTION 4: PROJECT HIGHLIGHTS (2 cols mobile, 4 cols desktop) */}
        <section
          aria-labelledby="highlights-heading"
          className="py-6 sm:py-8 bg-white border-b border-[#E2E2E2]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3.5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1"
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#FF393B]" />
                <span className="text-[10px] sm:text-[11px] font-display uppercase tracking-[0.18em] font-semibold text-[#666666]">
                  Project Highlights
                </span>
              </div>
              <h2
                id="highlights-heading"
                className="text-xl sm:text-3xl font-display font-light tracking-tight text-[#171717] leading-tight"
              >
                Architectural Principles in Practice
              </h2>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
              {project.highlights.map((item, idx) => {
                const IconComponent = HIGHLIGHT_ICONS[item.icon] || Layers;
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: 0.06 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -3 }}
                    className="group relative bg-[#FAFAFA] hover:bg-white border border-black/10 hover:border-[#FF393B] shadow-2xs hover:shadow-lg rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between gap-3 sm:gap-4 h-full overflow-hidden transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#FF393B]/[0.08] border border-[#FF393B]/20 flex items-center justify-center group-hover:bg-[#FF393B] transition-colors duration-300 shrink-0">
                        <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF393B] group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span className="text-lg sm:text-2xl font-display font-light text-[#CCCCCC] group-hover:text-[#FF393B]/60 transition-colors tabular-nums leading-none">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="space-y-1 sm:space-y-1.5">
                      <h3 className="text-xs sm:text-base font-display font-bold text-[#171717] group-hover:text-[#FF393B] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] sm:text-[13px] text-[#5F5F5F] leading-relaxed font-display font-light">
                        {item.description}
                      </p>
                    </div>

                    <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: INSTALLED SYSTEMS (2 cols mobile, 4 cols desktop) */}
        <section
          id="installed-systems"
          aria-labelledby="products-used-heading"
          className="py-6 sm:py-8 bg-[#F2F2F2] scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3.5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-end justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#FF393B]" />
                  <span className="text-[10px] sm:text-[11px] font-display uppercase tracking-[0.18em] font-semibold text-[#666666]">
                    Installed Systems
                  </span>
                </div>
                <h2
                  id="products-used-heading"
                  className="text-xl sm:text-3xl font-display font-light tracking-tight text-[#171717] leading-tight"
                >
                  Products Used in This Project
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-display font-bold uppercase tracking-[0.05em] text-[#171717] hover:text-[#FF393B] transition-colors shrink-0 whitespace-nowrap"
              >
                <span>All Systems</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </Link>
            </motion.div>

            {confirmedProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                {confirmedProducts.map((product, idx) => (
                  <motion.article
                    key={product.slug}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.06 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative bg-white border border-black/10 hover:border-[#FF393B] shadow-2xs hover:shadow-md rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 p-2.5 sm:p-3.5"
                  >
                    <div className="space-y-2">
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#F7F7F7]">
                        <img
                          src={product.mainImage}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="space-y-0.5 sm:space-y-1">
                        <p className="text-[9px] sm:text-[10px] font-display uppercase tracking-[0.08em] text-[#666666] font-medium line-clamp-1">
                          {product.category}
                        </p>
                        <h3 className="text-xs sm:text-base font-display font-bold text-[#171717] group-hover:text-[#FF393B] transition-colors leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-[10px] sm:text-xs text-[#5F5F5F] leading-relaxed font-display font-light line-clamp-2">
                          {product.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 mt-2.5 border-t border-[#F0F0F0]">
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center justify-between w-full text-[10px] sm:text-[11px] font-display font-bold uppercase tracking-[0.05em] text-[#171717] group-hover:text-[#FF393B] transition-colors"
                      >
                        <span>View Product</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                    <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-black/10 bg-white p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3 max-w-2xl">
                  <Package className="w-5 h-5 text-[#FF393B] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#5F5F5F] font-display font-light">
                    Installed systems for {project.name} will be listed here once confirmed.
                  </p>
                </div>
                <Link to="/products" className="btn-aarpu-primary shrink-0">
                  View Catalogue
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 6: TECHNICAL SPECIFICATIONS & ENGINEERING */}
        <TechnicalShowcase products={confirmedProducts} projectName={project.name} />

        {/* SECTION 7: PROJECT INSTALLATION GALLERY (Compact small grid, 2 cols mobile) */}
        <ProjectGallerySection
          categories={project.galleryCategories}
          items={project.galleryItems}
          projectName={project.name}
        />

        {/* SECTION 8: RELATED AARPU PRODUCTS — Image + Product Name ONLY, small compact size, 2 cols mobile */}
        {confirmedProducts.length > 0 && (
          <section
            aria-labelledby="related-products-heading"
            className="py-6 sm:py-8 bg-[#F7F7F7] border-t border-[#E2E2E2]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-2"
              >
                <span className="w-2.5 h-2.5 bg-[#FF393B]" />
                <h2
                  id="related-products-heading"
                  className="text-[10px] sm:text-[11px] font-display uppercase tracking-[0.18em] font-semibold text-[#666666]"
                >
                  Related Aarpu Products
                </h2>
              </motion.div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                {confirmedProducts.map((prod, idx) => (
                  <motion.div
                    key={prod.slug}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.06 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      to={`/products/${prod.slug}`}
                      className="group relative block bg-white border border-black/10 hover:border-[#FF393B] rounded-xl overflow-hidden transition-all duration-300 shadow-2xs hover:shadow-md"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F2F2F2]">
                        <img
                          src={prod.mainImage}
                          alt={prod.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="px-2.5 py-2 sm:px-3 sm:py-2.5 text-center">
                        <h3 className="text-[11px] sm:text-xs font-display font-bold text-[#171717] group-hover:text-[#FF393B] transition-colors leading-snug truncate">
                          {prod.name}
                        </h3>
                      </div>
                      <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#FF393B] group-hover:w-full transition-all duration-500 ease-out" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 9: ENQUIRY CTA (Compact light Aarpu CTA with small mobile buttons) */}
        <section
          aria-labelledby="enquiry-cta-heading"
          className="relative overflow-hidden w-full pt-8 sm:pt-10 pb-3 sm:pb-4 px-4 sm:px-6 bg-white border-t border-[#E2E2E2] text-[#171717]"
        >
          <div className="relative z-10 w-full max-w-4xl mx-auto text-center space-y-2.5">
            <motion.h2
              id="enquiry-cta-heading"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl sm:text-3xl font-display font-light tracking-tight text-[#171717] leading-tight"
            >
              Looking for the Right Window and Door Solutions for Your Project<span className="question-mark-standard">?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#5F5F5F] text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-display font-light"
            >
              Discover engineered aluminium window and door systems designed to complement modern architectural requirements.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1"
            >
              <Link to="/products" className="btn-aarpu-primary">
                <span>Explore Our Products</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </Link>
              <Link to="/contact" className="btn-aarpu-secondary">
                <span>Contact Us</span>
              </Link>
            </motion.div>
          </div>

          {/* Architectural AARPU bottom signature strip — always fully visible on mobile & desktop */}
          <div className="w-full max-w-7xl mx-auto mt-5 sm:mt-6 flex justify-center sm:justify-end pointer-events-none select-none">
            <AarpuLogoWatermark
              positionClassName="relative"
              sizeClassName="text-[clamp(2.4rem,10vw,6.25rem)]"
              trackingClassName="tracking-[0.18em]"
              leadingClassName="leading-[0.88]"
              colorClassName="text-[#FF393B]/[0.09]"
            />
          </div>
        </section>
      </main>
    </>
  );
}
