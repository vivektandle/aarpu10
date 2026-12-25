import { getProductByIdOrSlug } from './products';

export const PRODUCT_BROCHURE_MAP = {
  'ap-17-slide-ecoshield': {
    fileName: 'AARPU_AP_17_SLIDE_ECOSHIELD_MARKETING_BROCHURE.pdf',
    url: '/documents/AARPU_AP_17_SLIDE_ECOSHIELD_MARKETING_BROCHURE.pdf',
  },
  'ap-18-slide-luxoria': {
    fileName: 'AARPU_AP_18_SLIDE_LUXORIA_MARKETING_BROCHURE.pdf',
    url: '/documents/AARPU_AP_18_SLIDE_LUXORIA_MARKETING_BROCHURE.pdf',
  },
  'ap-19-slide-glissar': {
    fileName: 'AARPU_AP_19_SLIDE_GLISSAR_MARKETING_BROCHURE.pdf',
    url: '/documents/AARPU_AP_19_SLIDE_GLISSAR_MARKETING_BROCHURE.pdf',
  },
  'ap-20-slide-rollup': {
    fileName: 'AARPU_AP_20_SLIDE_ROLLUP_MARKETING_BROCHURE.pdf',
    url: '/documents/AARPU_AP_20_SLIDE_ROLLUP_MARKETING_BROCHURE.pdf',
  },
  'ap-34-curtain-wall': {
    fileName: 'AARPU_AP_34_CURTAIN_WALL_MARKETING_BROCHURE.pdf',
    url: '/documents/AARPU_AP_34_CURTAIN_WALL_MARKETING_BROCHURE.pdf',
  },
  'ap-38-swing-ecoshield': {
    fileName: 'AARPU_AP_38_SWING_CLASSIC_LINE_MARKETING_BROCHURE.pdf',
    url: '/documents/AARPU_AP_38_SWING_CLASSIC_LINE_MARKETING_BROCHURE.pdf',
  },
  'ap-47-swing-classic-line': {
    fileName: 'AARPU_AP_47_SWING_CLASSIC_LINE_MARKETING_BROCHURE.pdf',
    url: '/documents/AARPU_AP_47_SWING_CLASSIC_LINE_MARKETING_BROCHURE.pdf',
  },
};

export const GALLERY_CATEGORIES = [
  'Project Exterior',
  'Interior Views',
  'Window Installations',
  'Door Installations',
  'Technical Details',
];

const NANOLI_IMG_DIR = '/images/projects/nanoli-speedway';

export const NANOLI_SPEEDWAY_PROJECT = {
  slug: 'nanoli-speedway',
  route: '/projects/nanoli-speedway',
  name: 'Nanoli Speedway',
  heroTitle: 'NANOLI SPEEDWAY',
  subtitle: 'Precision-engineered window and door systems for a landmark motorsport destination.',
  shortDescription: 'Architectural window and door system solutions for a modern motorsport destination.',
  location: 'Nanoli, Pune, Maharashtra',
  category: 'Commercial / Motorsport Facility',
  coverImage: `${NANOLI_IMG_DIR}/nanoli-curved-exterior.jpeg`,
  heroImage: `${NANOLI_IMG_DIR}/nanoli-arrival-court.jpeg`,
  overview: {
    heading: 'Bringing Architectural Vision to Life',
    paragraphs: [
      'Nanoli Speedway is a motorsport destination designed to bring together performance, architecture and premium facilities in Nanoli, Pune, Maharashtra.',
      'Aarpu Windows and Door LLP contributes aluminium window and door system solutions coordinated with the project’s sweeping curved canopy geometry, terracotta V-columns and full-height glazing—uniting engineering discipline, natural daylight and contemporary visual clarity.',
    ],
  },
  highlights: [
    {
      id: 'architectural-integration',
      title: 'Architectural Integration',
      icon: 'Layers',
      description: 'Full-height glazed walls and entry portals aligned seamlessly beneath twin curved louvered canopies.',
      image: `${NANOLI_IMG_DIR}/nanoli-arrival-court.jpeg`,
    },
    {
      id: 'precision-engineering',
      title: 'Precision Engineering',
      icon: 'Compass',
      description: 'Slim vertical mullions coordinated around monumental terracotta V-columns for clean structural rhythm.',
      image: `${NANOLI_IMG_DIR}/nanoli-concourse-glazing.jpeg`,
    },
    {
      id: 'system-design',
      title: 'System Design',
      icon: 'Grid3X3',
      description: 'Double-height curved and angled curtain wall grids uniting interior concourses with outdoor courtyards.',
      image: `${NANOLI_IMG_DIR}/nanoli-atrium-curtainwall.jpeg`,
    },
    {
      id: 'modern-aesthetics',
      title: 'Modern Aesthetics',
      icon: 'Maximize2',
      description: 'Dark anodized aluminium framing highlighting transparency, natural light and continuous lawn vistas.',
      image: `${NANOLI_IMG_DIR}/nanoli-curved-exterior.jpeg`,
    },
  ],
  /*
   * Sample Aarpu catalogue systems showcased for Nanoli Speedway.
   * Update this array at any time to reflect the final confirmed installation list.
   */
  confirmedProductSlugs: [
    'ap-19-slide-glissar',
    'ap-34-curtain-wall',
    'ap-18-slide-luxoria',
    'ap-38-swing-ecoshield',
  ],
  scopeOfWork: 'Aluminium Curtain Walls, Sliding Doors & Casement Systems',
  completionYear: '2025',
  galleryCategories: GALLERY_CATEGORIES,
  galleryItems: [
    {
      id: 'ns-ext-1',
      src: `${NANOLI_IMG_DIR}/nanoli-curved-exterior.jpeg`,
      alt: 'Nanoli Speedway curved exterior facade with full-height dark aluminium glass curtain wall',
      caption: 'Curved Courtyard Elevation & Full-Height Glazed Facade',
      category: 'Project Exterior',
    },
    {
      id: 'ns-int-1',
      src: `${NANOLI_IMG_DIR}/nanoli-atrium-curtainwall.jpeg`,
      alt: 'Nanoli Speedway interior atrium showing angled double-height curtain wall and terracotta V-columns',
      caption: 'Double-Height Atrium & Angled Curtain Wall Partition',
      category: 'Interior Views',
    },
    {
      id: 'ns-win-1',
      src: `${NANOLI_IMG_DIR}/nanoli-concourse-glazing.jpeg`,
      alt: 'Sunlit Nanoli Speedway concourse corridor lined with tall vertical aluminium glazing mullions',
      caption: 'Concourse Vertical Mullion Glazing & Louvered Canopy View',
      category: 'Window Installations',
    },
    {
      id: 'ns-door-1',
      src: `${NANOLI_IMG_DIR}/nanoli-arrival-court.jpeg`,
      alt: 'Symmetrical Nanoli Speedway arrival court looking through the glazed hall and central doors',
      caption: 'Central Glazed Hall & Symmetrical Entry Door Portal',
      category: 'Door Installations',
    },
    {
      id: 'ns-tech-1',
      src: `${NANOLI_IMG_DIR}/nanoli-concourse-glazing.jpeg`,
      alt: 'Structural intersection of dark slim aluminium curtain wall mullions and terracotta V-columns',
      caption: 'Structural V-Column & Slim Mullion Alignment Detail',
      category: 'Technical Details',
    },
  ],
  seo: {
    title: 'Nanoli Speedway Project | Aarpu Windows and Door LLP',
    description: 'Explore Aarpu Windows and Door LLP’s architectural aluminium window and door system showcase for Nanoli Speedway in Nanoli, Pune, Maharashtra.',
    keywords: 'Nanoli Speedway, Nanoli Pune motorsport facility, Aarpu Windows and Door LLP, architectural aluminium windows and doors, commercial fenestration case study',
    ogImage: `${NANOLI_IMG_DIR}/nanoli-arrival-court.jpeg`,
  },
};

export const CASE_STUDIES = [NANOLI_SPEEDWAY_PROJECT];

export function getCaseStudyBySlug(slug) {
  if (!slug) return null;
  const normalized = slug.toLowerCase().trim();
  return CASE_STUDIES.find((item) => item.slug === normalized) || null;
}

export function getConfirmedProductsForProject(project) {
  if (!project?.confirmedProductSlugs?.length) return [];
  return project.confirmedProductSlugs
    .map((slug) => getProductByIdOrSlug(slug))
    .filter(Boolean);
}

export function getBrochureForProduct(product) {
  if (!product) return null;
  return PRODUCT_BROCHURE_MAP[product.slug] || PRODUCT_BROCHURE_MAP[product.id] || null;
}
