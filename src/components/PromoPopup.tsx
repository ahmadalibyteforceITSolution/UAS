"use client";

import { useState } from "react";
import { Check, Gift, X } from "lucide-react";

export default function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Bottom-left Floating Teaser Pill (matching myomedhealth.in Shopify Forms pill) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-20 left-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#101010] px-4 py-2.5 text-[12.5px] font-medium text-white shadow-[0_6px_22px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#103B68] md:bottom-5"
        >
          <Gift className="h-4 w-4 text-[#8AD6BD]" />
          <span>Get Exclusive MyoMed Offers!</span>
        </button>
      )}

      {/* Modal Overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-fade-in">
          <div className="relative w-full max-w-md bg-white p-7 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close offers popup"
              className="absolute right-4 top-4 p-1.5 text-[#101010]/60 transition hover:text-[#101010]"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#16A6A5]/15 text-[#16A6A5]">
                  <Check className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#103B68]">
                  Welcome to MyoMed™!
                </h3>
                <p className="mt-2 text-sm text-[#101010]/70">
                  Use code{" "}
                  <strong className="rounded bg-[#F0F0F0] px-2 py-0.5 text-[#101010]">
                    WELLNESS10
                  </strong>{" "}
                  at checkout for an extra 10% off your first order.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-6 w-full rounded-[16px] bg-[#101010] py-3 text-sm font-medium text-white transition hover:bg-[#103B68]"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A6A5]">
                  Exclusive Member Offer
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#103B68]">
                  Unlock 10% Off Your First Order
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#101010]/70">
                  Join 25,000+ wellness customers for early access to new
                  recovery essentials and exclusive bundle savings.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="h-[46px] w-full border border-[#101010]/30 px-4 text-sm text-[#101010] outline-none transition focus:border-[#103B68]"
                  />
                  <button
                    type="submit"
                    className="h-[46px] w-full bg-[#202223] text-sm font-medium text-white transition hover:bg-[#103B68]"
                  >
                    Claim My Offer
                  </button>
                </form>
                <p className="mt-3 text-center text-[11px] text-[#101010]/50">
                  No spam, unsubscribe anytime.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
