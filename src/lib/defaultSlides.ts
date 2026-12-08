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

export const DEFAULT_SLIDES: SlideRecord[] = [
  {
    _id: "slide-default-1",
    image: "/images/hero-slide-1.jpg",
    mobileImage: "/images/hero-slide-1.jpg",
    heading: "Banner 1 — Knee & Joint Wellness",
    subheading: "",
    ctaLabel: "Browse Collection",
    ctaHref: "/shop",
    alt: "Clinical knee joint wellness banner",
    order: 1,
    active: true,
  },
  {
    _id: "slide-default-2",
    image: "/images/hero-slide-2.jpg",
    mobileImage: "/images/hero-slide-2.jpg",
    heading: "Banner 2 — Foot & Ankle Comfort",
    subheading: "",
    ctaLabel: "Shop Now",
    ctaHref: "/shop?category=Foot+%26+Ankle",
    alt: "Anatomical ankle joint comfort banner",
    order: 2,
    active: true,
  },
  {
    _id: "slide-default-3",
    image: "/images/hero-slide-3.jpg",
    mobileImage: "/images/hero-slide-3.jpg",
    heading: "Banner 3 — Everyday Wellness",
    subheading: "",
    ctaLabel: "Discover More",
    ctaHref: "/shop",
    alt: "Cervical spine and neck relaxation banner",
    order: 3,
    active: true,
  },
];
