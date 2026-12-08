export const siteConfig = {
  name: "VeloMed Care",
  shortName: "VeloMed",
  tagline: "Clinical-Grade At-Home Relief & Recovery",
  description:
    "Physiotherapist-approved heated massagers, red light therapy wraps, and orthopedic recovery devices delivered across Pakistan with Cash on Delivery.",
  currency: {
    code: "PKR",
    symbol: "Rs.",
    locale: "en-PK",
  },
  freeShippingThreshold: 5000,
  standardShippingFee: 250,
  supportEmail: "support@velomedcare.com",
  supportPhone: "+92 300 1234567",
  whatsappNumber: "923001234567",
  announcement:
    "Free Nationwide Delivery on Orders Over Rs. 5,000 • Cash on Delivery Available • 30-Day Relief Guarantee",
};

export function formatPrice(amount: number): string {
  return `${siteConfig.currency.symbol} ${Math.round(amount).toLocaleString(
    siteConfig.currency.locale
  )}`;
}
