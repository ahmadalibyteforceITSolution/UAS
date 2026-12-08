"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/lib/siteConfig";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop All" },
  { href: "/#why-myomed", label: "About Us" },
  { href: "/track-order", label: "Track Order" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openCart } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  // Auto-rotating 3-slide announcement bar (3s interval matching myomedhealth.in)
  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % siteConfig.announcements.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Sticky-on-scroll-up header behavior matching Dawn's data-sticky-type="on-scroll-up"
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);
      if (currentY <= 120) {
        setHeaderVisible(true);
      } else if (currentY < lastScrollY) {
        setHeaderVisible(true);
      } else if (currentY > lastScrollY + 6) {
        setHeaderVisible(false);
      }
      lastScrollY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentAnnouncement = siteConfig.announcements[announcementIdx];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <>
      {/* Top Auto-Rotating Dark Announcement Bar (#101010) */}
      <div className="relative z-50 bg-[#101010] text-white">
        <div className="mx-auto flex h-[38px] max-w-[1200px] items-center justify-between px-3 sm:px-6">
          <button
            type="button"
            onClick={() =>
              setAnnouncementIdx(
                (prev) =>
                  (prev - 1 + siteConfig.announcements.length) %
                  siteConfig.announcements.length
              )
            }
            aria-label="Previous announcement"
            className="flex h-7 w-7 items-center justify-center text-white/70 transition hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          <Link
            href={currentAnnouncement.href}
            key={announcementIdx}
            className="animate-fade-in flex items-center gap-1.5 truncate px-2 text-center text-[11px] font-medium tracking-[0.06em] text-white transition hover:opacity-85 sm:text-[12.5px]"
          >
            <span className="truncate">{currentAnnouncement.text}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setAnnouncementIdx(
                (prev) => (prev + 1) % siteConfig.announcements.length
              )
            }
            aria-label="Next announcement"
            className="flex h-7 w-7 items-center justify-center text-white/70 transition hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Sticky-on-Scroll-Up Header (#FFFFFF bg, #103B68 navy foreground) */}
      <header
        className={`sticky top-0 z-40 w-full border-b border-[#103B68]/10 bg-white transition-transform duration-300 ${
          headerVisible ? "translate-y-0" : "-translate-y-full"
        } ${scrolled ? "shadow-[0_4px_20px_rgba(16,59,104,0.08)]" : ""}`}
      >
        <div className="mx-auto flex h-[78px] max-w-[1200px] items-center justify-between px-4 sm:px-8 lg:h-[96px]">
          {/* Mobile Hamburger + Search */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center text-[#103B68] transition hover:text-[#16A6A5]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="inline-flex h-10 w-10 items-center justify-center text-[#103B68] transition hover:text-[#16A6A5]"
            >
              <Search className="h-[19px] w-[19px]" />
            </button>
          </div>

          {/* Left: MyoMed Brand Logo + Desktop Nav */}
          <div className="flex items-center gap-10">
            <Link href="/" className="group flex items-center gap-2.5">
              {/* Medical Cross + Wellness Silhouette SVG Emblem */}
              <svg
                width="44"
                height="44"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 transition-transform duration-300 group-hover:scale-105"
              >
                <path
                  d="M19 6H29V19H42V29H29V42H19V29H6V19H19V6Z"
                  stroke="#103B68"
                  strokeWidth="2.4"
                  fill="#F4FBFA"
                />
                <circle cx="24" cy="14" r="3.2" fill="#16A6A5" />
                <path
                  d="M17 21.5C19.5 19.5 28.5 19.5 31 21.5M24 19V35M24 27L19.5 36M24 27L28.5 36"
                  stroke="#103B68"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 31C16 36.5 32 36.5 36 28"
                  stroke="#16A6A5"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
              <div className="leading-none">
                <span className="block text-[20px] font-bold tracking-[0.06em] text-[#103B68]">
                  MYOMED
                  <sup className="ml-0.5 text-[9px] font-semibold text-[#16A6A5]">
                    ™
                  </sup>
                </span>
                <span className="mt-0.5 block text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#16A6A5]">
                  Massage · Relax · Recover
                </span>
              </div>
            </Link>

            {/* Desktop Inline Navigation */}
            <nav className="hidden items-center gap-7 lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href.split("#")[0]) &&
                      link.href !== "/";
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`underline-link text-[14.5px] font-normal tracking-[0.04em] text-[#103B68] transition-colors hover:text-[#16A6A5] ${
                      isActive
                        ? "underline decoration-[#103B68] underline-offset-4"
                        : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Utility Icons (Search, Account/Admin, Cart Bag) */}
          <div className="flex items-center gap-1 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search catalog"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-[#103B68] transition hover:bg-[#103B68]/5 hover:text-[#16A6A5] lg:inline-flex"
            >
              <Search className="h-[20px] w-[20px] stroke-[1.6]" />
            </button>

            <Link
              href="/admin"
              aria-label="Account & Store Admin"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#103B68] transition hover:bg-[#103B68]/5 hover:text-[#16A6A5]"
            >
              <User className="h-[20px] w-[20px] stroke-[1.6]" />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping cart"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#103B68] transition hover:bg-[#103B68]/5 hover:text-[#16A6A5]"
            >
              <ShoppingBag className="h-[20px] w-[20px] stroke-[1.6]" />
              {itemCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#103B68] px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="animate-fade-in border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#103B68] transition hover:bg-[#FBFBFB] hover:text-[#16A6A5]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#103B68] transition hover:bg-[#FBFBFB] hover:text-[#16A6A5]"
              >
                Store Admin
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Search Overlay Bar */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-16 animate-fade-in">
          <div className="mx-4 w-full max-w-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#103B68]">
                Search MyoMed Essentials
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1 text-[#101010] hover:text-[#16A6A5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search knee massager, eye massager, ankle relief..."
                className="w-full border border-[#101010]/30 px-4 py-3 text-sm text-[#101010] outline-none focus:border-[#103B68]"
              />
              <button
                type="submit"
                className="shrink-0 bg-[#101010] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#103B68]"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
