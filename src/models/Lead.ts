import mongoose, { Schema, type Model } from "mongoose";

export type LeadStatus = "New Lead" | "Contacted" | "Converted" | "Closed";

export interface LeadCartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface LeadRecord {
  _id: string;
  phone: string;
  status: LeadStatus;
  items: LeadCartItem[];
  subtotal: number;
  source: string;
  notes?: string;
  orderNumber?: string;
  createdAt: string;
  updatedAt: string;
}

const LeadCartItemSchema = new Schema<LeadCartItem>(
  {
    productId: { type: String, required: true },
    slug: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const LeadSchema = new Schema(
  {
    phone: { type: String, required: true, trim: true, index: true },
    status: {
      type: String,
      enum: ["New Lead", "Contacted", "Converted", "Closed"],
      default: "New Lead",
    },
    items: { type: [LeadCartItemSchema], default: [] },
    subtotal: { type: Number, default: 0 },
    source: { type: String, default: "Add to Cart / Express Checkout" },
    notes: { type: String },
    orderNumber: { type: String },
  },
  { timestamps: true }
);

export const LeadModel: Model<LeadRecord> =
  (mongoose.models.Lead as Model<LeadRecord>) ||
  mongoose.model<LeadRecord>("Lead", LeadSchema);
