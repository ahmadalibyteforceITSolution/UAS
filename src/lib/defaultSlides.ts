export interface SlideRecord {
  _id: string;
  image: string;
  mobileImage?: string;
  heading: string;
  subheading: string;
  ctaLabel: string;
  ctaHref: string;
  alt: string;
  order: number;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Start with 1 clean banner by default; admin can edit it or add more slides anytime.
export const DEFAULT_SLIDES: SlideRecord[] = [
  {
    _id: "slide-default-1",
    image: "/images/hero-slide-1.jpg",
    mobileImage: "/images/hero-slide-1.jpg",
    heading: "Main Banner #1",
    subheading: "",
    ctaLabel: "Shop Now",
    ctaHref: "/shop",
    alt: "MyoMed featured wellness banner",
    order: 1,
    active: true,
  },
];
