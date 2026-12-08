"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import ScrollReveal from "@/components/ScrollReveal";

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
    <footer className="bg-[#101010] text-white">
      <div className="mx-auto max-w-[1100px] px-5 pt-16 pb-10 sm:px-8">
        {/* Top 3-Column Grid matching myomedhealth.in */}
        <ScrollReveal>
          <div className="grid gap-10 md:grid-cols-3">
            {/* Block 1: WARNING / Clinical Disclaimer */}
            <div>
              <h3 className="text-[15px] font-semibold uppercase tracking-[0.08em] text-white">
                WARNING
              </h3>
              <p className="mt-4 text-[13.5px] leading-[1.85] text-white/75">
                Any doctor-like imagery or illustrative characters featured on
                this website are used for representational purposes only and do
                not imply endorsement by a real medical professional. Wellness
                devices are not a substitute for professional medical advice.
              </p>
            </div>

            {/* Block 2: Contact Our Support Team */}
            <div>
              <h3 className="text-[15px] font-semibold tracking-[0.04em] text-white">
                Contact Our Support Team
              </h3>
              <p className="mt-4 text-[13.5px] leading-[1.85] text-white/75">
                Have questions about your order or choosing the right device?
              </p>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="mt-2 inline-block text-[14px] text-white underline decoration-white/40 underline-offset-4 transition hover:text-[#16A6A5] hover:decoration-[#16A6A5]"
              >
                {siteConfig.supportEmail}
              </a>
            </div>

            {/* Block 3: Customer Support */}
            <div>
              <h3 className="text-[15px] font-semibold tracking-[0.04em] text-white">
                Customer Support
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
                <li>
                  <Link
                    href="/#why-myomed"
                    className="transition hover:text-white hover:underline underline-offset-4"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="transition hover:text-white hover:underline underline-offset-4"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/track-order"
                    className="transition hover:text-white hover:underline underline-offset-4"
                  >
                    Track Your Order
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop"
                    className="transition hover:text-white hover:underline underline-offset-4"
                  >
                    Shop All Products
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        {/* Centered Newsletter Block */}
        <ScrollReveal delay={120}>
          <div className="mt-14 flex flex-col items-center text-center">
            <h3 className="text-[18px] font-normal tracking-[0.04em] text-white sm:text-[20px]">
              A Little More Wellness in Your Inbox.
            </h3>

            {subscribed ? (
              <div className="mt-5 inline-flex items-center gap-2 border border-[#16A6A5]/60 bg-[#16A6A5]/15 px-5 py-3 text-sm text-[#8AD6BD]">
                <Check className="h-4 w-4" />
                Thank you for subscribing to MyoMed updates!
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex w-full max-w-[360px] items-stretch border border-white/45 transition focus-within:border-white"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  aria-label="Email address"
                  className="h-[45px] w-full bg-transparent px-4 text-[14px] text-white placeholder:text-white/60 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-[45px] w-[48px] shrink-0 items-center justify-center text-white transition hover:bg-white hover:text-[#101010]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>

        {/* Bottom Copyright & Policy Links */}
        <div className="mt-14 border-t border-white/15 pt-7 text-center text-[12px] text-white/60">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()}, MyoMed.</span>
            <Link href="/#faq" className="transition hover:text-white">
              Privacy policy
            </Link>
            <Link href="/track-order" className="transition hover:text-white">
              Shipping policy
            </Link>
            <Link href="/#faq" className="transition hover:text-white">
              Refund policy
            </Link>
            <Link href="/track-order" className="transition hover:text-white">
              Contact information
            </Link>
            <Link href="/#faq" className="transition hover:text-white">
              Terms of service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
