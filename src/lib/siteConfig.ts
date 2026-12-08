export const siteConfig = {
  name: "MyoMed™",
  shortName: "MYOMED",
  tagline: "Make wellness part of your everyday.",
  description:
    "Thoughtfully chosen essentials for everyday comfort, care and recovery. 90 Days Money-Back Guarantee & Free Shipping all over India.",
  currency: {
    code: "INR",
    symbol: "Rs.",
    locale: "en-IN",
  },
  freeShippingThreshold: 0,
  standardShippingFee: 0,
  supportEmail: "support@myomedhealth.in",
  supportPhone: "+91 98765 43210",
  whatsappNumber: "919876543210",
  announcements: [
    {
      text: "🎁 90 DAYS MONEY-BACK GUARANTEE | SHOP WITH CONFIDENCE – DISCOVER MYOMED TODAY!",
      href: "/shop",
    },
    {
      text: "Free Shipping all over India",
      href: "/product/nmes-knee-massager-myomed",
    },
    {
      text: "50% off all orders",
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
