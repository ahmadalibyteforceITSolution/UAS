"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Mail } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-white">
      {/* Top Newsletter Strip matching reference design */}
      <div className="bg-[#0B3563] text-white">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-5 px-5 py-6 sm:px-8 lg:flex-row">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white sm:flex">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-[16px] font-bold tracking-[0.01em] text-white sm:text-[18px]">
                A Little More Wellness in Your Inbox.
              </h3>
              <p className="mt-0.5 text-[12px] text-white/75 sm:text-[12.5px]">
                Be the first to discover new arrivals, exclusive offers and
                everyday wellness essentials.
              </p>
            </div>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#8AD6BD]/40 bg-[#16A6A5]/20 px-5 py-2.5 text-xs font-semibold text-[#8AD6BD]">
              <Check className="h-4 w-4" />
              Thank you for subscribing to MyoMed updates!
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-[400px] items-stretch overflow-hidden rounded-xl bg-white p-1 shadow-sm"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your Email"
                aria-label="Email address"
                className="h-[40px] w-full bg-transparent px-3.5 text-[13.5px] text-[#103B68] placeholder:text-[#103B68]/45 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-[#1062C4] px-5 text-[13px] font-bold text-white transition hover:bg-[#0D4F9E]"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main Deep Navy Footer */}
      <div className="border-t border-white/10 bg-[#082A50] text-white">
        <div className="mx-auto max-w-[1140px] px-5 pb-8 pt-12 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Col 1: Brand Logo & Tagline */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex flex-col leading-none">
                <div className="relative inline-flex items-baseline">
                  <span className="text-[28px] font-extrabold tracking-[-0.03em] text-white">
                    MyoMed
                  </span>
                  <svg
                    width="16"
                    height="14"
                    viewBox="0 0 20 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="-ml-1 -mt-3 self-start text-[#8AD6BD]"
                  >
                    <path
                      d="M3 13C4.5 7 9.5 3 17 2C15.5 8.5 11 13.5 3 13Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <span className="mt-1.5 text-[11px] font-semibold italic tracking-[0.06em] text-[#8AD6BD]">
                  Massage · Relax · Recover
                </span>
              </Link>
              <p className="mt-4 max-w-[280px] text-[13px] leading-[1.7] text-white/75">
                Thoughtfully selected wellness essentials designed to make
                everyday comfort a little easier.
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-[14px] font-bold tracking-[0.02em] text-white">
                Quick Links
              </h4>
              <ul className="mt-4 space-y-2.5 text-[13px] text-white/75">
                <li>
                  <Link href="/" className="transition hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="transition hover:text-white">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#why-myomed"
                    className="transition hover:text-white"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/track-order"
                    className="transition hover:text-white"
                  >
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="transition hover:text-white">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Customer Support */}
            <div className="lg:col-span-3">
              <h4 className="text-[14px] font-bold tracking-[0.02em] text-white">
                Customer Support
              </h4>
              <ul className="mt-4 space-y-2.5 text-[13px] text-white/75">
                <li>
                  <Link
                    href="/track-order"
                    className="transition hover:text-white"
                  >
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="transition hover:text-white">
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="transition hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="transition hover:text-white">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/track-order"
                    className="transition hover:text-white"
                  >
                    Contact Information
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact Us + Payment Badges */}
            <div className="lg:col-span-3">
              <h4 className="text-[14px] font-bold tracking-[0.02em] text-white">
                Contact Us
              </h4>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="mt-4 inline-flex items-center gap-2 text-[13px] text-white/85 transition hover:text-[#8AD6BD]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#8AD6BD]" />
                <span>{siteConfig.supportEmail}</span>
              </a>

              {/* Payment Method Badges (VISA, Mastercard, UPI, RuPay) */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex h-7 items-center justify-center rounded-md bg-white px-2.5 text-[11px] font-black italic tracking-tight text-[#1A1F71] shadow-sm">
                  VISA
                </span>
                <span className="inline-flex h-7 items-center justify-center gap-0.5 rounded-md bg-white px-2 shadow-sm">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#EB001B]" />
                  <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#F79E1B]/90" />
                </span>
                <span className="inline-flex h-7 items-center justify-center rounded-md bg-white px-2.5 text-[11px] font-extrabold tracking-tight text-[#097939] shadow-sm">
                  UPI
                </span>
                <span className="inline-flex h-7 items-center justify-center rounded-md bg-white px-2.5 text-[11px] font-extrabold italic tracking-tight text-[#103B68] shadow-sm">
                  RuPay
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-10 border-t border-white/15 pt-6 text-center text-[12px] text-white/65">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <span>© {new Date().getFullYear()}, MyoMed.</span>
              <span className="hidden text-white/30 sm:inline">|</span>
              <Link href="/#faq" className="transition hover:text-white">
                Privacy policy
              </Link>
              <span className="hidden text-white/30 sm:inline">|</span>
              <Link
                href="/track-order"
                className="transition hover:text-white"
              >
                Shipping policy
              </Link>
              <span className="hidden text-white/30 sm:inline">|</span>
              <Link href="/#faq" className="transition hover:text-white">
                Refund policy
              </Link>
              <span className="hidden text-white/30 sm:inline">|</span>
              <Link href="/#faq" className="transition hover:text-white">
                Terms of service
              </Link>
              <span className="hidden text-white/30 sm:inline">|</span>
              <Link href="/#faq" className="transition hover:text-white">
                Cookie preferences
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
