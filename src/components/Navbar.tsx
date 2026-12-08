"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/lib/siteConfig";

function AnkleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M10 3v8.5c0 1.4-.7 2.7-1.9 3.4l-2.6 1.5A2.5 2.5 0 0 0 6.8 21h9.7a2.5 2.5 0 0 0 2.5-2.5c0-1.2-.8-2.2-2-2.4l-2.2-.5A2 2 0 0 1 13.3 13.6L14 3" />
      <path d="M9.5 11.5h4.2" />
    </svg>
  );
}

function KneeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 3l1.2 6.5a3 3 0 0 1 0 3.2L8.5 21" />
      <path d="M15 3l-1 6.2a3.2 3.2 0 0 1 1.5 2.8 3.2 3.2 0 0 1-1.5 2.8L15.5 21" />
      <path d="M9.5 11.5h5" />
      <path d="M9.5 14h5" />
    </svg>
  );
}

const PRODUCT_DROPDOWN_ITEMS = [
  {
    href: "/shop",
    label: "All Products",
    icon: ShoppingCart,
  },
  {
    href: "/product/ankle-relief-pro",
    label: "Ankle Relief Pro",
    icon: AnkleIcon,
  },
  {
    href: "/product/eye-massager",
    label: "Eye Massager",
    icon: Eye,
  },
  {
    href: "/product/nmes-knee-massager-myomed",
    label: "NMES Knee Massager",
    icon: KneeIcon,
  },
];

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop Products", hasDropdown: true },
  { href: "/#why-myomed", label: "About Us" },
  { href: "/track-order", label: "Track Order" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openCart } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on route change or outside click
  useEffect(() => {
    setProductsMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
            <Link href="/" className="group flex flex-col leading-none">
              <div className="relative inline-flex items-baseline">
                <span className="text-[28px] font-extrabold tracking-[-0.03em] text-[#103B68] transition-colors group-hover:text-[#0B2A4B] sm:text-[31px]">
                  MyoMed
                </span>
                {/* Subtle Wellness Leaf Accent matching reference logo */}
                <svg
                  width="16"
                  height="14"
                  viewBox="0 0 20 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="-ml-1 -mt-3 self-start text-[#16A6A5] transition-transform duration-300 group-hover:rotate-6"
                >
                  <path
                    d="M3 13C4.5 7 9.5 3 17 2C15.5 8.5 11 13.5 3 13Z"
                    fill="currentColor"
                  />
                  <path
                    d="M2 14C5.5 10.5 9.5 7.5 14 5"
                    stroke="#103B68"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
                <sup className="ml-0.5 text-[9px] font-bold text-[#103B68]/70">
                  ™
                </sup>
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="h-[1.5px] w-5 rounded-full bg-[#103B68]/70" />
                <span className="text-[9.5px] font-semibold italic tracking-[0.06em] text-[#103B68]/85 sm:text-[10.5px]">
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
                    : link.hasDropdown
                      ? pathname.startsWith("/shop") ||
                        pathname.startsWith("/product/")
                      : pathname.startsWith(link.href.split("#")[0]) &&
                        link.href !== "/";

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.href}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setProductsMenuOpen(true)}
                      onMouseLeave={() => setProductsMenuOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={() => setProductsMenuOpen((prev) => !prev)}
                        aria-expanded={productsMenuOpen}
                        aria-haspopup="menu"
                        className={`inline-flex items-center gap-1 py-2 text-[14.5px] font-medium tracking-[0.03em] text-[#103B68] transition-colors hover:text-[#16A6A5] ${
                          isActive
                            ? "underline decoration-[#103B68] underline-offset-4"
                            : ""
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            productsMenuOpen ? "rotate-180 text-[#16A6A5]" : ""
                          }`}
                        />
                      </button>

                      {/* Floating White Dropdown Card matching reference */}
                      {productsMenuOpen && (
                        <div
                          role="menu"
                          className="animate-fade-in absolute left-0 top-full z-50 w-[238px] pt-2"
                        >
                          <div className="overflow-hidden rounded-2xl border border-[#103B68]/10 bg-white p-2 shadow-[0_14px_34px_rgba(16,59,104,0.14)]">
                            {PRODUCT_DROPDOWN_ITEMS.map((item) => {
                              const Icon = item.icon;
                              const itemActive = pathname === item.href;
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  role="menuitem"
                                  onClick={() => setProductsMenuOpen(false)}
                                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition ${
                                    itemActive
                                      ? "bg-[#EEF6FB] text-[#103B68]"
                                      : "text-[#103B68]/90 hover:bg-[#F3F8FC] hover:text-[#103B68]"
                                  }`}
                                >
                                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF6FB] text-[#103B68] transition group-hover:bg-[#103B68] group-hover:text-white">
                                    <Icon className="h-[18px] w-[18px]" />
                                  </span>
                                  <span className="leading-snug">
                                    {item.label}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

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
              {NAV_LINKS.map((link) => {
                if (link.hasDropdown) {
                  return (
                    <div key={link.href} className="rounded-xl bg-[#F8FBFD]">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileProductsOpen((prev) => !prev)
                        }
                        className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-medium text-[#103B68] transition hover:text-[#16A6A5]"
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            mobileProductsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileProductsOpen && (
                        <div className="space-y-1 px-2 pb-2.5">
                          {PRODUCT_DROPDOWN_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-[14px] font-medium text-[#103B68]/90 transition hover:bg-white hover:text-[#16A6A5]"
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#EEF6FB] text-[#103B68]">
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span>{item.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#103B68] transition hover:bg-[#FBFBFB] hover:text-[#16A6A5]"
                  >
                    {link.label}
                  </Link>
                );
              })}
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
