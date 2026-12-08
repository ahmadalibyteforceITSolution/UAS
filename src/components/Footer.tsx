import Link from "next/link";
import { Activity, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-brand-900/10 bg-brand-950 text-brand-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-800 text-emerald-300">
                <Activity className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                {siteConfig.shortName}
                <span className="text-emerald-400">Care</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-brand-200/80">
              {siteConfig.description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-900/80 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              1-Year Replacement Warranty
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Shop by Area
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-200/80">
              <li>
                <Link href="/shop" className="hover:text-white">
                  All Recovery Devices
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Knee+%26+Joint"
                  className="hover:text-white"
                >
                  Knee & Joint Relief
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Eye+%26+Head"
                  className="hover:text-white"
                >
                  Eye & Migraine Care
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Foot+%26+Ankle"
                  className="hover:text-white"
                >
                  Foot & Ankle Compression
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Back+%26+Posture"
                  className="hover:text-white"
                >
                  Back & Lumbar Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-200/80">
              <li>
                <Link href="/track-order" className="hover:text-white">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white">
                  Cash on Delivery Info
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white">
                  Warranty & 30-Day Trial
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white">
                  Store Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Support Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-brand-200/80">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-emerald-400" />
                {siteConfig.supportEmail}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-emerald-400" />
                {siteConfig.supportPhone}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                Nationwide Express COD Delivery — Lahore, Karachi, Islamabad &
                150+ Cities
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brand-900 pt-6 text-xs text-brand-300/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Built with Next.js & MongoDB • Wellness devices are not a substitute
            for professional medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
