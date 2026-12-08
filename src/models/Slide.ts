import mongoose, { Schema, Model } from "mongoose";
import { DEFAULT_SLIDES, type SlideRecord } from "@/lib/defaultSlides";

export { DEFAULT_SLIDES, type SlideRecord };

const SlideSchema = new Schema(
  {
    image: { type: String, required: true },
    mobileImage: { type: String, default: "" },
    heading: { type: String, default: "Hero Banner" },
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
