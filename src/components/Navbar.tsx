"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  Menu,
  PackageSearch,
  ShieldCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/lib/siteConfig";

const NAV_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?category=Knee+%26+Joint", label: "Knee & Joint" },
  { href: "/shop?category=Eye+%26+Head", label: "Eye & Head" },
  { href: "/shop?category=Back+%26+Posture", label: "Back & Posture" },
  { href: "/track-order", label: "Track Order" },
  { href: "/admin", label: "Admin" },
];

export default function Navbar() {
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}
      <div className="bg-brand-900 px-4 py-2 text-center text-xs font-medium tracking-wide text-brand-50">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          {siteConfig.announcement}
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-brand-100/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-900 text-emerald-300 shadow-sm">
              <Activity className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-brand-950">
                {siteConfig.shortName}
                <span className="text-brand-600">Care</span>
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-slate-400 sm:block">
                Clinical Wellness
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 transition-colors hover:text-brand-700"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/track-order"
              className="hidden items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 lg:inline-flex"
            >
              <PackageSearch className="h-3.5 w-3.5 text-brand-700" />
              Track
            </Link>

            <button
              onClick={openCart}
              aria-label="Open shopping cart"
              className="relative inline-flex items-center gap-2 rounded-full bg-brand-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-400 px-1.5 text-xs font-bold text-brand-950">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {mobileOpen && (
          <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-800"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
