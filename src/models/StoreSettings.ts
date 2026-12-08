import mongoose, { Schema } from "mongoose";

export interface StoreSettingsRecord {
  metaPixelId: string;
  metaPixelEnabled: boolean;
  googleAnalyticsId: string;
  whatsappNumber: string;
  updatedAt: string;
}

export const DEFAULT_STORE_SETTINGS: StoreSettingsRecord = {
  metaPixelId: "",
  metaPixelEnabled: false,
  googleAnalyticsId: "",
  whatsappNumber: "+91 98765 43210",
  updatedAt: new Date().toISOString(),
};

const StoreSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    metaPixelId: { type: String, default: "" },
    metaPixelEnabled: { type: Boolean, default: false },
    googleAnalyticsId: { type: String, default: "" },
    whatsappNumber: { type: String, default: "+91 98765 43210" },
  },
  { timestamps: true }
);

export const StoreSettingsModel =
  mongoose.models.StoreSettings ||
  mongoose.model("StoreSettings", StoreSettingsSchema);
