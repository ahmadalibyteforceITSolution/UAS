import mongoose, { Schema, Model } from "mongoose";

export interface SlideRecord {
  _id: string;
  image: string;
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
    heading: "Make wellness part of your everyday.",
    subheading:
      "Thoughtfully chosen essentials for everyday comfort, care and recovery.",
    ctaLabel: "Browse Collection",
    ctaHref: "/shop",
    alt: "Clinical knee joint wellness X-ray visual",
    order: 1,
    active: true,
  },
  {
    _id: "slide-default-2",
    image: "/images/hero-slide-2.jpg",
    heading: "Your comfort deserves attention.",
    subheading:
      "Discover convenient wellness essentials designed to make your everyday self-care routine a little easier.",
    ctaLabel: "Shop Now",
    ctaHref: "/shop?category=Foot+%26+Ankle",
    alt: "Anatomical ankle joint comfort highlight",
    order: 2,
    active: true,
  },
  {
    _id: "slide-default-3",
    image: "/images/hero-slide-3.jpg",
    heading: "Small steps towards everyday wellness.",
    subheading:
      "Explore practical products designed to complement your personal comfort and relaxation routine.",
    ctaLabel: "Discover More",
    ctaHref: "/shop",
    alt: "Cervical spine and neck relaxation visual",
    order: 3,
    active: true,
  },
];

const SlideSchema = new Schema(
  {
    image: { type: String, required: true },
    heading: { type: String, required: true },
    subheading: { type: String, default: "" },
    ctaLabel: { type: String, default: "Shop Now" },
    ctaHref: { type: String, default: "/shop" },
    alt: { type: String, default: "Hero wellness banner" },
    order: { type: Number, default: 1 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const SlideModel: Model<Omit<SlideRecord, "_id">> =
  (mongoose.models.Slide as Model<Omit<SlideRecord, "_id">>) ||
  mongoose.model<Omit<SlideRecord, "_id">>("Slide", SlideSchema);
