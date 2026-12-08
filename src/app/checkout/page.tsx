"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Building2,
  CheckCircle2,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/siteConfig";

const POPULAR_CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Gujranwala",
  "Sialkot",
  "Quetta",
];

export default function CheckoutPage() {
  const { items, subtotal, shippingFee, total, clearCart } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Lahore");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "Bank Transfer">(
    "COD"
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    customerName: string;
    city: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          email,
          city,
          address,
          notes,
          paymentMethod,
          items: items.map((i) => ({
            productId: i.productId,
            slug: i.slug,
            name: i.name,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to place order. Please try again.");
        return;
      }

      setConfirmedOrder({
        orderNumber: data.order.orderNumber,
        total: data.order.total,
        customerName: data.order.customerName,
        city: data.order.city,
      });
      clearCart();
    } catch {
      setError("Network error while placing order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-lg sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-emerald-700">
            Order Confirmed
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Thank you, {confirmedOrder.customerName}!
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Your order has been received and will be dispatched to{" "}
            <strong>{confirmedOrder.city}</strong> shortly.
          </p>

          <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Your Tracking Order ID
            </p>
            <p className="mt-1 text-2xl font-extrabold tracking-wide text-brand-950">
              {confirmedOrder.orderNumber}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Payable on Delivery: <strong>{formatPrice(confirmedOrder.total)}</strong>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={`/track-order?q=${encodeURIComponent(
                confirmedOrder.orderNumber
              )}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-bold text-white hover:bg-brand-800"
            >
              Track Your Order
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Add a clinical recovery device to proceed to Cash on Delivery
          checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-bold text-white hover:bg-brand-800"
        >
          Browse Devices
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
          Fast 1-Step Checkout
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Complete Your Order
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
        >
          <h2 className="text-lg font-bold text-slate-900">
            1. Delivery Details
          </h2>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Usman Tariq"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-600"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">
                Mobile / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03XX-XXXXXXX"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-600"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">
                City *
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-600"
              >
                {POPULAR_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="Other">Other City</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">
                Email (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-600"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">
              Complete Street Address *
            </label>
            <textarea
              required
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House #, Street #, Sector / Block, Nearest Landmark"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-600"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">
              Delivery Notes (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Call before delivery"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-600"
            />
          </div>

          {/* Payment Method */}
          <div className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-bold text-slate-900">
              2. Payment Method
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("COD")}
                className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${
                  paymentMethod === "COD"
                    ? "border-brand-700 bg-brand-50/70"
                    : "border-slate-200 hover:border-brand-300"
                }`}
              >
                <Banknote className="h-6 w-6 shrink-0 text-brand-700" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Cash on Delivery
                  </p>
                  <p className="text-xs text-slate-500">
                    Pay cash at your doorstep
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("Bank Transfer")}
                className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${
                  paymentMethod === "Bank Transfer"
                    ? "border-brand-700 bg-brand-50/70"
                    : "border-slate-200 hover:border-brand-300"
                }`}
              >
                <Building2 className="h-6 w-6 shrink-0 text-brand-700" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Bank Transfer / Raast
                  </p>
                  <p className="text-xs text-slate-500">
                    Priority dispatch after confirmation
                  </p>
                </div>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-6 py-4 text-base font-extrabold text-white shadow-md transition hover:bg-brand-800 disabled:opacity-60"
          >
            <Lock className="h-4 w-4 text-emerald-300" />
            {submitting
              ? "Placing Your Order..."
              : `Confirm Order • ${formatPrice(total)}`}
          </button>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>

            <ul className="mt-4 divide-y divide-slate-100">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-3 py-3.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-20 shrink-0 rounded-xl border border-slate-100 bg-brand-50 object-cover"
                  />
                  <div className="flex-1">
                    <p className="line-clamp-2 text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Qty: {item.quantity} × {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Express Delivery</span>
                <span className="font-bold text-emerald-700">
                  {shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-extrabold text-brand-950">
                <span>Total ({paymentMethod})</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 rounded-2xl bg-brand-50/70 p-4 text-xs text-brand-900">
              <p className="flex items-center gap-2 font-semibold">
                <Truck className="h-4 w-4 text-brand-700" />
                Dispatched within 24 hours with SMS/WhatsApp tracking
              </p>
              <p className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="h-4 w-4 text-brand-700" />
                30-Day Relief Guarantee & 1-Year Replacement Warranty
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
