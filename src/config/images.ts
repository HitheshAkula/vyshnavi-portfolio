/**
 * Central Image Manifest — Bitra Sri Vyshnavi Portfolio
 *
 * Original uploaded photographs are stored in:
 *   - public/images/portraits/vyshnavi-portrait.jpg
 *   - public/images/dance/vyshnavi-kuchipudi-portrait.jpg
 *
 * Future uploads can be dropped into:
 *   - public/images/portraits/
 *   - public/images/dance/
 *   - public/images/art/
 *   - public/images/education/
 *   - public/images/certificates/
 *   - public/images/gallery/
 * and registered in `galleryImages` below.
 */

export type GalleryCategory =
  | "Portraits"
  | "Kuchipudi"
  | "Performances"
  | "Art"
  | "College Life"
  | "Achievements";

export interface ManagedImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption?: string;
  width: number;
  height: number;
  objectPosition: string;
  category: GalleryCategory;
  featured?: boolean;
  /** True only for atmospheric editorial still-life imagery (never for portraits or claimed artwork). */
  isEditorialMood?: boolean;
}

export const primaryAssets = {
  personalPortrait: {
    id: "vyshnavi-personal-portrait",
    src: "/images/portraits/vyshnavi-portrait.jpg",
    alt: "Bitra Sri Vyshnavi smiling outdoors wearing a deep brown top and ivory trousers against lush greenery",
    title: "Natural Portrait",
    caption: "Bitra Sri Vyshnavi — Personal Portrait",
    width: 899,
    height: 1599,
    objectPosition: "50% 28%",
    category: "Portraits" as GalleryCategory,
    featured: true,
    isEditorialMood: false,
  },
  kuchipudiPortrait: {
    id: "vyshnavi-kuchipudi-portrait",
    src: "/images/dance/vyshnavi-kuchipudi-portrait.jpg",
    alt: "Bitra Sri Vyshnavi in traditional red and green silk Kuchipudi attire with antique gold temple jewelry, jasmine flowers, and expressive abhinaya pose",
    title: "Abhinaya in Crimson & Gold",
    caption: "Bitra Sri Vyshnavi — 13 Years of Kuchipudi Classical Dance",
    width: 1440,
    height: 1354,
    objectPosition: "50% 18%",
    category: "Kuchipudi" as GalleryCategory,
    featured: true,
    isEditorialMood: false,
  },
  engineerPortrait: {
    id: "vyshnavi-engineer-portrait",
    src: "/images/portraits/vyshnavi-engineer.jpg",
    alt: "Bitra Sri Vyshnavi smiling in a pink traditional-modern outfit against a soft blue and cream event backdrop",
    title: "Bitra Sri Vyshnavi — Engineering & Campus",
    caption: "Bitra Sri Vyshnavi — Computer Science & Engineering Student",
    width: 1049,
    height: 882,
    objectPosition: "44% 62%",
    category: "Portraits" as GalleryCategory,
    featured: true,
    isEditorialMood: false,
  },
  engineerEditorial: {
    id: "editorial-engineer-workspace",
    src: "/images/editorial/engineer-workspace.jpg",
    alt: "Minimalist editorial desk with a dark laptop, ivory linen notebook, brass fountain pen, and warm architectural sunlight",
    title: "Study & Engineering Aesthetic",
    caption: "Editorial mood imagery representing software engineering focus",
    width: 864,
    height: 1152,
    objectPosition: "50% 50%",
    category: "College Life" as GalleryCategory,
    featured: false,
    isEditorialMood: true,
  },
  kuchipudiGhungroo: {
    id: "editorial-kuchipudi-ghungroo",
    src: "/images/editorial/kuchipudi-ghungroo.jpg",
    alt: "Traditional brass Kuchipudi ghungroo ankle bells tied with maroon cord resting on crimson and emerald zari silk beside jasmine buds",
    title: "Ghungroo & Zari Silk",
    caption: "Editorial mood still-life celebrating classical Kuchipudi tradition",
    width: 864,
    height: 1152,
    objectPosition: "50% 55%",
    category: "Kuchipudi" as GalleryCategory,
    featured: false,
    isEditorialMood: true,
  },
  artistEditorial: {
    id: "editorial-artist-atelier",
    src: "/images/editorial/artist-atelier.jpg",
    alt: "Artist studio table with blank deckle-edge paper, fine wooden sable paintbrushes in a brass vessel, and muted maroon, dusty rose, and gold pigment swatches",
    title: "The Quiet Atelier",
    caption: "Editorial mood imagery of artist studio materials",
    width: 864,
    height: 1152,
    objectPosition: "50% 50%",
    category: "Art" as GalleryCategory,
    featured: false,
    isEditorialMood: true,
  },
} satisfies Record<string, ManagedImage>;

/**
 * Authentic personal & portfolio gallery items.
 * Only categories that have at least one image here appear in the gallery filter bar.
 * Add newly uploaded photographs into the corresponding folder and append an entry here.
 */
export const galleryImages: ManagedImage[] = [
  primaryAssets.kuchipudiPortrait,
  primaryAssets.personalPortrait,
  primaryAssets.engineerPortrait,
];

/**
 * Editorial atmospheric images kept separately so the gallery remains strictly
 * curated with authentic photographs of Bitra Sri Vyshnavi (and her future uploads).
 */
export const editorialMoodImages: ManagedImage[] = [
  primaryAssets.kuchipudiGhungroo,
  primaryAssets.engineerEditorial,
  primaryAssets.artistEditorial,
];

export const allGalleryCategoryOrder: GalleryCategory[] = [
  "Portraits",
  "Kuchipudi",
  "Performances",
  "Art",
  "College Life",
  "Achievements",
];
