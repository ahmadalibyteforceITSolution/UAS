"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  Check,
  CheckCircle2,
  Lock,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/siteConfig";

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    shippingFee,
    total,
    capturedPhone,
    setCapturedLead,
    clearCapturedLead,
    clearCart,
  } = useCart();

  // Step 1 = Mobile Number (saved immediately to Admin on Next), Step 2 = Shipping & Payment
  const [step, setStep] = useState<1 | 2>(capturedPhone ? 2 : 1);
  const [phone, setPhone] = useState(capturedPhone);
  const [savingLead, setSavingLead] = useState(false);
  const lastAutoSavedRef = useRef("");

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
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

  useEffect(() => {
    if (capturedPhone && !phone) {
      setPhone(capturedPhone);
      setStep(2);
    }
  }, [capturedPhone, phone]);

  // Auto-save phone lead as soon as 10+ digits are entered on Checkout Step 1
  useEffect(() => {
    if (step !== 1 || items.length === 0) return;
    const cleaned = phone.trim();
    const digits = cleaned.replace(/\D/g, "");
    if (digits.length < 10 || digits === lastAutoSavedRef.current) return;

    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone: cleaned,
            items: items.map((i) => ({
              productId: i.productId,
              slug: i.slug,
              name: i.name,
              image: i.image,
              price: i.price,
              quantity: i.quantity,
            })),
            subtotal,
            source: "Checkout Step 1 Auto-Capture",
          }),
        });
        if (res.ok) {
          const data = await res.json();
          lastAutoSavedRef.current = digits;
          setCapturedLead(cleaned, data.lead?._id ?? null);
        }
      } catch {
        // Silent background capture
      }
    }, 700);

    return () => clearTimeout(timer);
  }, [phone, step, items, subtotal, setCapturedLead]);

  // Step 1 Handler: Save phone number to Admin immediately before shipping screen
  const handleStep1Next = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const cleaned = phone.trim();
    if (cleaned.replace(/\D/g, "").length < 8) {
      setError("Please enter a valid mobile number (at least 8 digits).");
      return;
    }

    setSavingLead(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: cleaned,
          items: items.map((i) => ({
            productId: i.productId,
            slug: i.slug,
            name: i.name,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
          })),
          subtotal,
          source: "Checkout Step 1",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not continue. Please try again.");
        return;
      }
      setCapturedLead(cleaned, data.lead?._id ?? null);
      setStep(2);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSavingLead(false);
    }
  };

  // Step 2 Handler: Complete order with Shipping & Payment Details
  const handlePlaceOrder = async (e: React.FormEvent) => {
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
      clearCapturedLead();
    } catch {
      setError("Network error while placing order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="animate-fade-up rounded-2xl border border-[#16A6A5]/30 bg-white p-8 text-center shadow-lg sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eef9f9] text-[#108474]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#16A6A5]">
            Order Confirmed
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#103B68] sm:text-3xl">
            Thank you, {confirmedOrder.customerName}!
          </h1>
          <p className="mt-2 text-sm text-[#101010]/70">
            Your MyoMed™ order has been received and will be dispatched to{" "}
            <strong className="text-[#101010]">{confirmedOrder.city}</strong>{" "}
            shortly.
          </p>

          <div className="mt-6 rounded-xl border border-[#103B68]/15 bg-[#FBFBFB] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#103B68]">
              Your Tracking Order ID
            </p>
            <p className="mt-1 text-2xl font-bold tracking-wide text-[#103B68]">
              {confirmedOrder.orderNumber}
            </p>
            <p className="mt-1 text-xs text-[#101010]/70">
              Total Payable:{" "}
              <strong className="text-[#101010]">
                {formatPrice(confirmedOrder.total)}
              </strong>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={`/track-order?q=${encodeURIComponent(
                confirmedOrder.orderNumber
              )}`}
              className="inline-flex items-center gap-2 rounded-[16px] bg-[#101010] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#103B68]"
            >
              Track Your Order
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-[16px] border border-[#101010]/20 bg-white px-6 py-3 text-sm font-medium text-[#101010] transition hover:bg-[#FBFBFB]"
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
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F2F2F2] text-[#103B68]">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-[#103B68]">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-[#101010]/65">
          Add a wellness essential to proceed to express checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-[16px] bg-[#101010] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#103B68]"
        >
          Browse Collection
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FBFBFB] py-10 sm:py-14">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        {/* Progress Stepper */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A6A5]">
              Express 2-Step Checkout
            </p>
            <h1 className="mt-1 text-[28px] font-bold text-[#103B68] sm:text-[34px]">
              Complete Your Order
            </h1>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold">
            <div
              className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 ${
                step === 1
                  ? "bg-[#103B68] text-white"
                  : "bg-[#eef9f9] text-[#108474]"
              }`}
            >
              {step === 2 ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <span>1</span>
              )}
              <span>Mobile Number</span>
            </div>
            <span className="h-[1px] w-5 bg-[#101010]/20" />
            <div
              className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 ${
                step === 2
                  ? "bg-[#103B68] text-white"
                  : "bg-[#F0F0F0] text-[#101010]/50"
              }`}
            >
              <span>2</span>
              <span>Shipping & Payment</span>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Panel: Step 1 OR Step 2 */}
          <div className="lg:col-span-7">
            {step === 1 ? (
              <form
                onSubmit={handleStep1Next}
                className="animate-fade-in space-y-6 rounded-2xl border border-[#101010]/10 bg-white p-6 shadow-sm sm:p-8"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef9f9] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#108474]">
                    Step 1 of 2
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-[#103B68]">
                    Enter Your Mobile Number
                  </h2>
                  <p className="mt-1 text-sm text-[#101010]/65">
                    We&apos;ll send your live order confirmation & delivery
                    updates on WhatsApp/SMS.
                  </p>
                </div>

                {error && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                    {error}
                  </div>
                )}

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.06em] text-[#103B68]">
                    Mobile / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#103B68]/60" />
                    <input
                      type="tel"
                      required
                      autoFocus
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="h-[52px] w-full rounded-[14px] border border-[#103B68]/25 pl-11 pr-4 text-[15px] text-[#101010] outline-none transition focus:border-[#103B68] focus:ring-2 focus:ring-[#16A6A5]/20"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingLead}
                  className="flex h-[54px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#101010] px-6 text-[15px] font-medium text-white shadow-md transition hover:bg-[#103B68] disabled:opacity-60"
                >
                  {savingLead ? "Saving..." : "Next: Enter Shipping Details"}
                  <ArrowRight className="h-4 w-4" />
                </button>

                <div className="flex flex-wrap items-center justify-center gap-4 border-t border-[#101010]/10 pt-4 text-xs text-[#101010]/60">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#16A6A5]" />
                    90 Days Money-Back Guarantee
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-[#16A6A5]" />
                    Free Shipping All Over India
                  </span>
                </div>
              </form>
            ) : (
              <form
                onSubmit={handlePlaceOrder}
                className="animate-fade-in space-y-6 rounded-2xl border border-[#101010]/10 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#101010]/10 pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef9f9] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#108474]">
                      Step 2 of 2
                    </span>
                    <h2 className="mt-2 text-xl font-bold text-[#103B68]">
                      Shipping Details & Payment
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#103B68] underline underline-offset-4 hover:text-[#16A6A5]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Change Phone
                  </button>
                </div>

                {/* Confirmed Mobile Badge */}
                <div className="flex items-center justify-between rounded-xl border border-[#16A6A5]/30 bg-[#eef9f9]/70 px-4 py-3 text-sm">
                  <span className="flex items-center gap-2 font-medium text-[#103B68]">
                    <Phone className="h-4 w-4 text-[#16A6A5]" />
                    Mobile Number: <strong>{phone}</strong>
                  </span>
                  <span className="text-xs font-semibold text-[#108474]">
                    Verified
                  </span>
                </div>

                {error && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                    {error}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#103B68]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full rounded-[12px] border border-[#101010]/20 px-4 py-2.5 text-sm outline-none focus:border-[#103B68]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#103B68]">
                      City / State *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Mumbai, Delhi, Bengaluru"
                      className="w-full rounded-[12px] border border-[#101010]/20 px-4 py-2.5 text-sm outline-none focus:border-[#103B68]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#103B68]">
                    Complete Shipping Address & PIN Code *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat #, Street, Area, Landmark, PIN Code"
                    className="w-full rounded-[12px] border border-[#101010]/20 px-4 py-2.5 text-sm outline-none focus:border-[#103B68]"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#103B68]">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-[12px] border border-[#101010]/20 px-4 py-2.5 text-sm outline-none focus:border-[#103B68]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#103B68]">
                      Delivery Notes (Optional)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Call before delivery"
                      className="w-full rounded-[12px] border border-[#101010]/20 px-4 py-2.5 text-sm outline-none focus:border-[#103B68]"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="border-t border-[#101010]/10 pt-5">
                  <h3 className="text-sm font-bold uppercase tracking-[0.06em] text-[#103B68]">
                    Payment Method
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("COD")}
                      className={`flex items-center gap-3 rounded-[14px] border-2 p-4 text-left transition ${
                        paymentMethod === "COD"
                          ? "border-[#103B68] bg-[#eef9f9]/60"
                          : "border-[#101010]/15 hover:border-[#16A6A5]"
                      }`}
                    >
                      <Banknote className="h-6 w-6 shrink-0 text-[#103B68]" />
                      <div>
                        <p className="text-sm font-semibold text-[#101010]">
                          Cash on Delivery
                        </p>
                        <p className="text-xs text-[#101010]/60">
                          Pay cash at your doorstep
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("Bank Transfer")}
                      className={`flex items-center gap-3 rounded-[14px] border-2 p-4 text-left transition ${
                        paymentMethod === "Bank Transfer"
                          ? "border-[#103B68] bg-[#eef9f9]/60"
                          : "border-[#101010]/15 hover:border-[#16A6A5]"
                      }`}
                    >
                      <Building2 className="h-6 w-6 shrink-0 text-[#103B68]" />
                      <div>
                        <p className="text-sm font-semibold text-[#101010]">
                          UPI / Bank Transfer
                        </p>
                        <p className="text-xs text-[#101010]/60">
                          Priority express dispatch
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex h-[54px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#101010] px-6 text-[15px] font-medium text-white shadow-md transition hover:bg-[#103B68] disabled:opacity-60"
                >
                  <Lock className="h-4 w-4 text-[#8AD6BD]" />
                  {submitting
                    ? "Placing Your Order..."
                    : `Confirm Order • ${formatPrice(total)}`}
                </button>
              </form>
            )}
          </div>

          {/* Right Panel: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-[#101010]/10 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#103B68]">Order Summary</h2>

              <ul className="mt-4 divide-y divide-[#101010]/10">
                {items.map((item) => (
                  <li key={item.productId} className="flex gap-3 py-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 border border-[#101010]/10 bg-[#F2F2F2] object-cover"
                    />
                    <div className="flex-1">
                      <p className="line-clamp-2 text-sm font-medium text-[#101010]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#101010]/60">
                        Qty: {item.quantity} × {formatPrice(item.price)}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-[#101010]">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2 border-t border-[#101010]/10 pt-4 text-sm">
                <div className="flex justify-between text-[#101010]/70">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#101010]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#101010]/70">
                  <span>Shipping (All over India)</span>
                  <span className="font-semibold text-[#108474]">
                    {shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#101010]/10 pt-3 text-base font-bold text-[#103B68]">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 rounded-xl bg-[#FBFBFB] p-4 text-xs text-[#103B68]">
                <p className="flex items-center gap-2 font-medium">
                  <Truck className="h-4 w-4 text-[#16A6A5]" />
                  Free Shipping all over India with careful packaging
                </p>
                <p className="flex items-center gap-2 font-medium">
                  <ShieldCheck className="h-4 w-4 text-[#16A6A5]" />
                  90 Days Money-Back Guarantee • Dedicated Support
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
