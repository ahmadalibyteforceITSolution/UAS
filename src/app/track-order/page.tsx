"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Package,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import type { OrderRecord, OrderStatus } from "@/models/Order";
import { formatPrice } from "@/lib/siteConfig";

const STEPS: OrderStatus[] = ["Pending", "Confirmed", "Dispatched", "Delivered"];

function TrackOrderInner() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const runSearch = async (term: string) => {
    if (!term.trim()) return;
    setLoading(true);
    setError("");
    setSearched(true);
    try {
      const res = await fetch(
        `/api/orders/track?q=${encodeURIComponent(term.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to search orders");
        setOrders([]);
      } else {
        setOrders(data.orders || []);
      }
    } catch {
      setError("Network error while tracking order.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      runSearch(initialQuery);
    }
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(query);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
          Real-Time Shipment Status
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Track Your Order
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter your Order ID (e.g.{" "}
          <button
            type="button"
            onClick={() => {
              setQuery("VM-2026-1001");
              runSearch("VM-2026-1001");
            }}
            className="font-bold text-brand-700 underline"
          >
            VM-2026-1001
          </button>
          ) or mobile phone number.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-7 flex flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Order ID (VM-2026-XXXX) or Phone Number"
            className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm shadow-sm outline-none focus:border-brand-600"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-2xl bg-brand-900 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800 disabled:opacity-60"
        >
          {loading ? "Checking..." : "Track Order"}
        </button>
      </form>

      {error && (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {searched && !loading && orders.length === 0 && !error && (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Package className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-base font-bold text-slate-900">
            No order found for &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Double-check your Order ID or phone number and try again.
          </p>
        </div>
      )}

      <div className="mt-8 space-y-6">
        {orders.map((order) => {
          const currentStepIdx = STEPS.indexOf(order.status);
          const isCancelled = order.status === "Cancelled";

          return (
            <div
              key={order._id}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold text-slate-400">
                    Order Number
                  </p>
                  <p className="text-lg font-extrabold text-brand-950">
                    {order.orderNumber}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                    isCancelled
                      ? "bg-rose-100 text-rose-700"
                      : order.status === "Delivered"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-brand-100 text-brand-900"
                  }`}
                >
                  {isCancelled ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : order.status === "Dispatched" ? (
                    <Truck className="h-3.5 w-3.5" />
                  ) : order.status === "Delivered" ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  {order.status}
                </span>
              </div>

              {/* Progress Stepper */}
              {!isCancelled && (
                <div className="my-6 grid grid-cols-4 gap-2">
                  {STEPS.map((step, idx) => {
                    const reached = idx <= currentStepIdx;
                    return (
                      <div key={step} className="text-center">
                        <div
                          className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                            reached
                              ? "bg-brand-900 text-white"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          {idx + 1}
                        </div>
                        <p
                          className={`mt-1.5 text-[11px] font-bold ${
                            reached ? "text-brand-900" : "text-slate-400"
                          }`}
                        >
                          {step}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="grid gap-4 rounded-2xl bg-slate-50 p-4 text-xs sm:grid-cols-2">
                <div>
                  <p className="font-semibold text-slate-400">Recipient</p>
                  <p className="mt-0.5 font-bold text-slate-900">
                    {order.customerName} ({order.phone})
                  </p>
                  <p className="text-slate-600">
                    {order.address}, {order.city}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-semibold text-slate-400">Payment & Total</p>
                  <p className="mt-0.5 text-base font-extrabold text-brand-950">
                    {formatPrice(order.total)}
                  </p>
                  <p className="text-slate-600">{order.paymentMethod}</p>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                {order.items.map((item) => (
                  <li
                    key={`${order._id}-${item.productId}`}
                    className="flex items-center justify-between py-2.5"
                  >
                    <span className="font-medium text-slate-800">
                      {item.name}{" "}
                      <span className="text-xs text-slate-400">
                        × {item.quantity}
                      </span>
                    </span>
                    <span className="font-bold text-slate-900">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-slate-500">
          Loading order tracker...
        </div>
      }
    >
      <TrackOrderInner />
    </Suspense>
  );
}
