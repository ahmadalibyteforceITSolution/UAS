export const siteConfig = {
  name: "MyoMed™",
  shortName: "MYOMED",
  tagline: "Make Wellness Part of Your Everyday",
  description:
    "Thoughtfully chosen wellness essentials for everyday comfort, care, and recovery. 90-day money-back guarantee & free shipping.",
  currency: {
    code: "PKR",
    symbol: "Rs.",
    locale: "en-PK",
  },
  freeShippingThreshold: 5000,
  standardShippingFee: 250,
  supportEmail: "support@myomedhealth.in",
  supportPhone: "+92 300 1234567",
  whatsappNumber: "923001234567",
  announcements: [
    {
      text: "🎁 90 DAYS MONEY-BACK GUARANTEE | SHOP WITH CONFIDENCE – DISCOVER MYOMED TODAY!",
      href: "/shop",
    },
    {
      text: "Free Shipping all over Nationwide",
      href: "/shop",
    },
    {
      text: "Up to 50% off all wellness essentials",
      href: "/shop",
    },
  ],
};

export function formatPrice(amount: number): string {
  return `${siteConfig.currency.symbol} ${amount.toLocaleString(
    siteConfig.currency.locale,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  )}`;
}
