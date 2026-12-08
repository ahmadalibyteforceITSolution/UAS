import mongoose, { Schema, Model } from "mongoose";

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Dispatched"
  | "Delivered"
  | "Cancelled";

export interface OrderLineItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface OrderRecord {
  _id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email?: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: "COD" | "Bank Transfer";
  status: OrderStatus;
  items: OrderLineItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  createdAt: string;
}

const OrderLineItemSchema = new Schema(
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

const OrderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true, index: true },
    email: { type: String },
    city: { type: String, required: true },
    address: { type: String, required: true },
    notes: { type: String },
    paymentMethod: {
      type: String,
      enum: ["COD", "Bank Transfer"],
      default: "COD",
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Dispatched", "Delivered", "Cancelled"],
      default: "Pending",
    },
    items: { type: [OrderLineItemSchema], required: true },
    subtotal: { type: Number, required: true },
    shippingFee: { type: Number, required: true, default: 0 },
    discount: { type: Number, required: true, default: 0 },
    total: { type: Number, required: true },
  },
  { timestamps: true }
);

export const OrderModel: Model<OrderRecord> =
  (mongoose.models.Order as Model<OrderRecord>) ||
  mongoose.model<OrderRecord>("Order", OrderSchema);
