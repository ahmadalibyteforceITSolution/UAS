import mongoose, { Schema, Model } from "mongoose";
import type { ProductItem } from "@/lib/seedData";

export type ProductDocument = Omit<ProductItem, "_id"> & {
  _id: mongoose.Types.ObjectId;
};

const ReviewSchema = new Schema(
  {
    id: { type: String, required: true },
    author: { type: String, required: true },
    city: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, required: true },
    comment: { type: String, required: true },
    verified: { type: Boolean, default: true },
    date: { type: String, required: true },
  },
  { _id: false }
);

const SpecSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);

const ProductSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    subtitle: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Knee & Joint",
        "Eye & Head",
        "Foot & Ankle",
        "Back & Posture",
        "Deep Tissue",
      ],
    },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, required: true, min: 0 },
    badge: { type: String },
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
    stock: { type: Number, default: 25 },
    featured: { type: Boolean, default: false },
    image: { type: String, required: true },
    gallery: { type: [String], default: [] },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    highlights: { type: [String], default: [] },
    howItWorks: { type: [String], default: [] },
    specs: { type: [SpecSchema], default: [] },
    reviews: { type: [ReviewSchema], default: [] },
  },
  { timestamps: true }
);

export const ProductModel: Model<ProductDocument> =
  (mongoose.models.Product as Model<ProductDocument>) ||
  mongoose.model<ProductDocument>("Product", ProductSchema);
