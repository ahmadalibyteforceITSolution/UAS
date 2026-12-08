"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Database,
  DollarSign,
  Download,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Pencil,
  Phone,
  PhoneCall,
  Plus,
  RefreshCw,
  Search,
  ShoppingCart,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { ProductItem } from "@/lib/seedData";
import type { OrderRecord, OrderStatus } from "@/models/Order";
import type { LeadRecord, LeadStatus } from "@/models/Lead";
import type { SlideRecord } from "@/lib/defaultSlides";
import { formatPrice } from "@/lib/siteConfig";

const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Dispatched",
  "Delivered",
  "Cancelled",
];

const LEAD_STATUSES: LeadStatus[] = [
  "New Lead",
  "Contacted",
  "Converted",
  "Closed",
];

const CATEGORIES = [
  "Knee & Joint",
  "Eye & Head",
  "Foot & Ankle",
  "Back & Posture",
  "Deep Tissue",
] as const;

const IMAGE_PRESETS = [
  { label: "Knee Massager", value: "/images/knee-massager.svg" },
  { label: "Eye Massager", value: "/images/eye-massager.svg" },
  { label: "Ankle Massager", value: "/images/ankle-massager.svg" },
  { label: "Percussion Gun", value: "/images/percussion-massager.svg" },
  { label: "Lumbar Belt", value: "/images/lumbar-belt.svg" },
];

export default function AdminDashboardPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<
    "leads" | "orders" | "products" | "slider" | "tracking"
  >("orders");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState<
    OrderStatus | "All"
  >("All");
  const [metaPixelId, setMetaPixelId] = useState("");
  const [metaPixelEnabled, setMetaPixelEnabled] = useState(false);
  const [googleAnalyticsId, setGoogleAnalyticsId] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("+91 98765 43210");
  const [savingSettings, setSavingSettings] = useState(false);
  const [copiedPixel, setCopiedPixel] = useState(false);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [slides, setSlides] = useState<SlideRecord[]>([]);
  const [source, setSource] = useState<"mongodb" | "demo">("demo");
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");

  // Product Form State (Create + Edit)
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("Knee & Joint");
  const [price, setPrice] = useState("2499");
  const [compareAtPrice, setCompareAtPrice] = useState("4999");
  const [badge, setBadge] = useState("Sale");
  const [image, setImage] = useState("/images/knee-massager.svg");
  const [shortDescription, setShortDescription] = useState("");
  const [uploadingProductImg, setUploadingProductImg] = useState(false);

  // Slider Form State (Create + Edit)
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);
  const [slideImage, setSlideImage] = useState("");
  const [slideMobileImage, setSlideMobileImage] = useState("");
  const [slideHeading, setSlideHeading] = useState("");
  const [slideCtaHref, setSlideCtaHref] = useState("/shop");
  const [slideOrder, setSlideOrder] = useState("1");
  const [slideActive, setSlideActive] = useState(true);
  const [uploadingSlideImg, setUploadingSlideImg] = useState(false);
  const [uploadingMobileSlideImg, setUploadingMobileSlideImg] = useState(false);

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/auth");
      const data = await res.json();
      setAuthenticated(Boolean(data.authenticated));
    } finally {
      setAuthChecked(true);
    }
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [prodRes, ordRes, leadRes, slideRes, settingsRes] = await Promise.all(
        [
          fetch("/api/products"),
          fetch("/api/orders"),
          fetch("/api/leads"),
          fetch("/api/slides"),
          fetch("/api/settings"),
        ]
      );
      const prodData = await prodRes.json();
      const ordData = await ordRes.json();
      const leadData = await leadRes.json();
      const slideData = await slideRes.json();
      const settingsData = await settingsRes.json().catch(() => ({}));
      setProducts(prodData.products || []);
      setOrders(ordData.orders || []);
      setLeads(leadData.leads || []);
      setSlides(slideData.slides || []);
      if (settingsData.settings) {
        setMetaPixelId(settingsData.settings.metaPixelId || "");
        setMetaPixelEnabled(Boolean(settingsData.settings.metaPixelEnabled));
        setGoogleAnalyticsId(settingsData.settings.googleAnalyticsId || "");
        setWhatsappNumber(
          settingsData.settings.whatsappNumber || "+91 98765 43210"
        );
      }
      setSource(prodData.source || "demo");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (authenticated) {
      loadData();
    }
  }, [authenticated, loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid passcode.");
        return;
      }
      setPasscodeInput("");
      setAuthenticated(true);
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const uploadImageFile = async (
    file: File,
    onSuccess: (url: string) => void,
    setBusy: (busy: boolean) => void
  ) => {
    setBusy(true);
    setStatusMessage("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(data.error || "Image upload failed.");
        return;
      }
      onSuccess(data.url);
      setStatusMessage("Image uploaded successfully!");
    } catch {
      setStatusMessage("Network error while uploading image.");
    } finally {
      setBusy(false);
    }
  };

  const handleSeed = async () => {
    setStatusMessage("Seeding catalog...");
    const res = await fetch("/api/seed", { method: "POST" });
    const data = await res.json();
    setStatusMessage(data.message || "Catalog seeded.");
    await loadData();
  };

  const handleUpdateLeadStatus = async (id: string, newStatus: LeadStatus) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l._id === id ? { ...l, status: newStatus } : l))
      );
      setStatusMessage(`Lead updated to ${newStatus}`);
    }
  };

  const handleUpdateOrderStatus = async (id: string, newStatus: OrderStatus) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      setOrders((prev) =>
        prev.map((o) => (o._id === id ? { ...o, status: newStatus } : o))
      );
      setStatusMessage(`Order updated to ${newStatus}`);
    }
  };

  const resetProductForm = () => {
    setEditingProductId(null);
    setName("");
    setSubtitle("");
    setCategory("Knee & Joint");
    setPrice("2499");
    setCompareAtPrice("4999");
    setBadge("Sale");
    setImage("/images/knee-massager.svg");
    setShortDescription("");
  };

  const handleStartEditProduct = (prod: ProductItem) => {
    setEditingProductId(prod._id);
    setName(prod.name);
    setSubtitle(prod.subtitle || "");
    setCategory(
      (CATEGORIES.includes(prod.category as (typeof CATEGORIES)[number])
        ? prod.category
        : "Knee & Joint") as (typeof CATEGORIES)[number]
    );
    setPrice(String(prod.price));
    setCompareAtPrice(String(prod.compareAtPrice || prod.price));
    setBadge(prod.badge || "");
    setImage(prod.image || "/images/knee-massager.svg");
    setShortDescription(prod.shortDescription || "");
    setStatusMessage(`Editing "${prod.name}"`);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name,
      subtitle,
      category,
      price: Number(price),
      compareAtPrice: Number(compareAtPrice),
      badge,
      image,
      shortDescription,
      featured: true,
    };

    const res = editingProductId
      ? await fetch(`/api/products/${editingProductId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    if (res.ok) {
      resetProductForm();
      setStatusMessage(
        editingProductId
          ? "Product updated successfully!"
          : "Product added to catalog!"
      );
      await loadData();
    } else {
      const data = await res.json().catch(() => ({}));
      setStatusMessage(data.error || "Could not save product.");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      if (editingProductId === id) resetProductForm();
      setProducts((prev) => prev.filter((p) => p._id !== id));
      setStatusMessage("Product removed.");
    }
  };

  // Slider Handlers
  const resetSlideForm = () => {
    setEditingSlideId(null);
    setSlideImage("");
    setSlideMobileImage("");
    setSlideHeading("");
    setSlideCtaHref("/shop");
    setSlideOrder(String(slides.length + 1));
    setSlideActive(true);
  };

  const handleStartEditSlide = (slide: SlideRecord) => {
    setEditingSlideId(slide._id);
    setSlideImage(slide.image);
    setSlideMobileImage(slide.mobileImage || slide.image);
    setSlideHeading(slide.heading || "");
    setSlideCtaHref(slide.ctaHref || "/shop");
    setSlideOrder(String(slide.order || 1));
    setSlideActive(slide.active !== false);
    setStatusMessage(`Editing slide "${slide.heading || `#${slide.order}`}"`);
  };

  const handleSaveSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    const label = slideHeading.trim() || `Banner #${slideOrder}`;
    const payload = {
      image: slideImage,
      mobileImage: slideMobileImage || slideImage,
      heading: label,
      subheading: "",
      ctaLabel: "Shop Now",
      ctaHref: slideCtaHref || "/shop",
      alt: label,
      order: Number(slideOrder) || 1,
      active: slideActive,
    };

    const res = editingSlideId
      ? await fetch(`/api/slides/${editingSlideId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : await fetch("/api/slides", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    if (res.ok) {
      resetSlideForm();
      setStatusMessage(
        editingSlideId
          ? "Homepage slider updated!"
          : "New slide added to homepage!"
      );
      await loadData();
    } else {
      const data = await res.json().catch(() => ({}));
      setStatusMessage(data.error || "Could not save slide.");
    }
  };

  const handleToggleSlideActive = async (slide: SlideRecord) => {
    const res = await fetch(`/api/slides/${slide._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !slide.active }),
    });
    if (res.ok) {
      setSlides((prev) =>
        prev.map((s) => (s._id === slide._id ? { ...s, active: !s.active } : s))
      );
      setStatusMessage(
        !slide.active ? "Slide is now visible on homepage." : "Slide hidden."
      );
    }
  };

  const handleDeleteSlide = async (id: string) => {
    const res = await fetch(`/api/slides/${id}`, { method: "DELETE" });
    if (res.ok) {
      if (editingSlideId === id) resetSlideForm();
      setSlides((prev) => prev.filter((s) => s._id !== id));
      setStatusMessage("Slide removed.");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          metaPixelId: metaPixelId.trim(),
          metaPixelEnabled,
          googleAnalyticsId: googleAnalyticsId.trim(),
          whatsappNumber: whatsappNumber.trim(),
        }),
      });
      if (res.ok) {
        setStatusMessage(
          metaPixelEnabled && metaPixelId.trim()
            ? `Meta Pixel (${metaPixelId.trim()}) saved & active across the store!`
            : "Tracking & store settings saved."
        );
      } else {
        setStatusMessage("Could not save tracking settings.");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const pixelSnippet = `<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId.trim() || "YOUR_PIXEL_ID"}');
fbq('track', 'PageView');
</script>
<!-- End Meta Pixel Code -->`;

  const handleCopyPixelSnippet = async () => {
    try {
      await navigator.clipboard.writeText(pixelSnippet);
      setCopiedPixel(true);
      setTimeout(() => setCopiedPixel(false), 2000);
    } catch {
      setStatusMessage("Could not copy snippet automatically.");
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      orderStatusFilter === "All" || order.status === orderStatusFilter;
    const q = orderSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      order.orderNumber.toLowerCase().includes(q) ||
      order.customerName.toLowerCase().includes(q) ||
      order.phone.toLowerCase().includes(q) ||
      order.city.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleExportOrdersCsv = () => {
    const header = [
      "Order ID",
      "Customer",
      "Phone",
      "City",
      "Address",
      "Items",
      "Total",
      "Payment",
      "Status",
      "Date",
    ];
    const rows = filteredOrders.map((o) => [
      o.orderNumber,
      o.customerName,
      o.phone,
      o.city,
      o.address,
      o.items.map((i) => `${i.name} x${i.quantity}`).join(" | "),
      String(o.total),
      o.paymentMethod,
      o.status,
      new Date(o.createdAt).toLocaleString(),
    ]);
    const csv = [header, ...rows]
      .map((r) =>
        r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `myomed-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const newLeadsCount = leads.filter((l) => l.status === "New Lead").length;

  if (!authChecked) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center text-sm text-[#101010]/60">
        Checking admin session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16">
        <form
          onSubmit={handleLogin}
          className="w-full space-y-5 rounded-2xl border border-[#101010]/10 bg-white p-8 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#103B68] text-white">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#16A6A5]">
                MyoMed™ Store Admin
              </p>
              <h1 className="text-xl font-bold text-[#103B68]">Admin Login</h1>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#101010]/65">
            Enter your admin passcode to manage products, homepage slider
            images, phone leads, and customer orders.
          </p>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#103B68]">
              Admin Passcode
            </label>
            <input
              type="password"
              required
              autoFocus
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              placeholder="Enter passcode"
              className="w-full rounded-xl border border-[#101010]/20 px-4 py-2.5 text-sm outline-none focus:border-[#103B68]"
            />
          </div>

          {authError && (
            <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full rounded-[16px] bg-[#103B68] py-3 text-sm font-semibold text-white transition hover:bg-[#0b2a4b] disabled:opacity-60"
          >
            {loggingIn ? "Signing in..." : "Unlock Admin Panel"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#16A6A5]">
            MyoMed™ Store Management Portal
          </p>
          <h1 className="mt-1 text-3xl font-bold text-[#103B68]">
            Admin Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              source === "mongodb"
                ? "bg-[#eef9f9] text-[#108474]"
                : "bg-amber-100 text-amber-900"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            {source === "mongodb"
              ? "MongoDB Connected"
              : "Demo Mode (Set MONGODB_URI in .env.local)"}
          </span>

          <button
            type="button"
            onClick={loadData}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#101010]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#103B68] hover:bg-[#FBFBFB]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleSeed}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#101010]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#103B68] hover:bg-[#FBFBFB]"
          >
            Seed Products
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="mt-4 rounded-xl border border-[#16A6A5]/30 bg-[#eef9f9] px-4 py-2.5 text-xs font-semibold text-[#103B68]">
          {statusMessage}
        </div>
      )}

      {/* KPI Cards */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#16A6A5]/30 bg-[#eef9f9]/60 p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#103B68]">
            <span>Phone Leads (Call Recovery)</span>
            <PhoneCall className="h-4 w-4 text-[#16A6A5]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#103B68]">
            {leads.length}
            {newLeadsCount > 0 && (
              <span className="ml-2 rounded-full bg-[#16A6A5] px-2 py-0.5 text-[11px] font-semibold text-white">
                {newLeadsCount} new
              </span>
            )}
          </p>
        </div>

        <div className="rounded-2xl border border-[#101010]/10 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#101010]/60">
            <span>Gross Revenue</span>
            <DollarSign className="h-4 w-4 text-[#108474]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#101010]">
            {formatPrice(totalRevenue)}
          </p>
        </div>

        <div className="rounded-2xl border border-[#101010]/10 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#101010]/60">
            <span>Completed Orders</span>
            <ShoppingCart className="h-4 w-4 text-[#103B68]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#101010]">
            {orders.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#101010]/10 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#101010]/60">
            <span>Active Products</span>
            <Package className="h-4 w-4 text-[#103B68]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#101010]">
            {products.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-[#101010]/10 pb-3">
        <button
          type="button"
          onClick={() => setTab("leads")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "leads"
              ? "bg-[#103B68] text-white"
              : "bg-[#F2F2F2] text-[#101010] hover:bg-[#E5E5E5]"
          }`}
        >
          <Phone className="h-4 w-4" />
          Phone Leads ({leads.length})
        </button>

        <button
          type="button"
          onClick={() => setTab("orders")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "orders"
              ? "bg-[#103B68] text-white"
              : "bg-[#F2F2F2] text-[#101010] hover:bg-[#E5E5E5]"
          }`}
        >
          Orders ({orders.length})
        </button>

        <button
          type="button"
          onClick={() => setTab("products")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "products"
              ? "bg-[#103B68] text-white"
              : "bg-[#F2F2F2] text-[#101010] hover:bg-[#E5E5E5]"
          }`}
        >
          Products ({products.length})
        </button>

        <button
          type="button"
          onClick={() => setTab("slider")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "slider"
              ? "bg-[#103B68] text-white"
              : "bg-[#F2F2F2] text-[#101010] hover:bg-[#E5E5E5]"
          }`}
        >
          <ImageIcon className="h-4 w-4" />
          Hero Slider ({slides.length})
        </button>

        <button
          type="button"
          onClick={() => setTab("tracking")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "tracking"
              ? "bg-[#103B68] text-white"
              : "bg-[#F2F2F2] text-[#101010] hover:bg-[#E5E5E5]"
          }`}
        >
          <Code2 className="h-4 w-4" />
          Meta Pixel &amp; Tracking
          {metaPixelEnabled && metaPixelId.trim() && (
            <span className="h-2 w-2 rounded-full bg-[#16A6A5]" />
          )}
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-[#101010]/60">
          Loading store data...
        </div>
      ) : tab === "leads" ? (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#101010]/10 bg-white">
          <div className="border-b border-[#101010]/10 bg-[#FBFBFB] px-5 py-3.5 text-xs text-[#101010]/70">
            Every customer who enters their phone number after clicking{" "}
            <strong className="text-[#103B68]">Add to Cart → Next</strong> is
            saved here instantly—even if they don&apos;t finish shipping details.
          </div>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#101010]/10 bg-[#FBFBFB] text-xs uppercase text-[#101010]/60">
              <tr>
                <th className="px-5 py-3.5">Phone Number</th>
                <th className="px-5 py-3.5">Cart Items</th>
                <th className="px-5 py-3.5">Cart Value</th>
                <th className="px-5 py-3.5">Captured</th>
                <th className="px-5 py-3.5">Quick Action</th>
                <th className="px-5 py-3.5">Lead Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101010]/10">
              {leads.map((lead) => {
                const digitsOnly = lead.phone.replace(/\D/g, "");
                return (
                  <tr key={lead._id} className="hover:bg-[#FBFBFB]">
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#103B68]">{lead.phone}</p>
                      <p className="text-[11px] text-[#101010]/55">
                        {lead.source}
                        {lead.orderNumber ? ` • ${lead.orderNumber}` : ""}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#101010]/75">
                      {lead.items.length > 0
                        ? lead.items
                            .map((i) => `${i.name} (×${i.quantity})`)
                            .join(", ")
                        : "—"}
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#101010]">
                      {formatPrice(lead.subtotal)}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#101010]/60">
                      {new Date(lead.createdAt).toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${lead.phone}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#103B68] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#16A6A5]"
                        >
                          <PhoneCall className="h-3.5 w-3.5" />
                          Call
                        </a>
                        <a
                          href={`https://wa.me/${digitsOnly}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[#108474]/30 bg-[#eef9f9] px-3 py-1.5 text-xs font-medium text-[#108474] transition hover:bg-[#108474] hover:text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          handleUpdateLeadStatus(
                            lead._id,
                            e.target.value as LeadStatus
                          )
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold outline-none ${
                          lead.status === "New Lead"
                            ? "border-amber-300 bg-amber-50 text-amber-900"
                            : lead.status === "Converted"
                              ? "border-[#16A6A5]/40 bg-[#eef9f9] text-[#108474]"
                              : "border-[#101010]/20 bg-white text-[#101010]"
                        }`}
                      >
                        {LEAD_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
              {leads.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-[#101010]/55"
                  >
                    No phone leads captured yet. Add a product to cart and enter
                    a number to test!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : tab === "orders" ? (
        <div className="mt-6 space-y-4">
          {/* Orders Toolbar: Search, Status Filter, CSV Export */}
          <div className="flex flex-col gap-3 rounded-2xl border border-[#101010]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#101010]/45" />
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Search by Order ID, customer name, phone, or city..."
                className="w-full rounded-xl border border-[#101010]/15 bg-[#FBFBFB] py-2 pl-10 pr-4 text-sm outline-none focus:border-[#103B68] focus:bg-white"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={orderStatusFilter}
                onChange={(e) =>
                  setOrderStatusFilter(e.target.value as OrderStatus | "All")
                }
                className="rounded-xl border border-[#101010]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#103B68] outline-none focus:border-[#103B68]"
              >
                <option value="All">All Statuses ({orders.length})</option>
                {ORDER_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st} ({orders.filter((o) => o.status === st).length})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleExportOrdersCsv}
                disabled={filteredOrders.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#103B68] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0b2a4b] disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#101010]/10 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#101010]/10 bg-[#FBFBFB] text-xs uppercase text-[#101010]/60">
                <tr>
                  <th className="px-5 py-3.5">Order ID</th>
                  <th className="px-5 py-3.5">Customer &amp; Address</th>
                  <th className="px-5 py-3.5">Items</th>
                  <th className="px-5 py-3.5">Total</th>
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#101010]/10">
                {filteredOrders.map((order) => {
                  const cleanDigits = order.phone.replace(/\D/g, "");
                  const waText = encodeURIComponent(
                    `Hello ${order.customerName}, thank you for ordering from MyoMed™! Your order ${order.orderNumber} (${formatPrice(order.total)}) is currently ${order.status}.`
                  );
                  return (
                    <tr key={order._id} className="hover:bg-[#FBFBFB]">
                      <td className="px-5 py-4 align-top">
                        <p className="font-bold text-[#103B68]">
                          {order.orderNumber}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#101010]/50">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <p className="font-semibold text-[#101010]">
                          {order.customerName}
                        </p>
                        <p className="text-xs font-medium text-[#103B68]">
                          {order.phone}
                        </p>
                        <p className="mt-0.5 max-w-[230px] text-[11.5px] leading-snug text-[#101010]/60">
                          {order.address}, {order.city}
                        </p>
                      </td>
                      <td className="px-5 py-4 align-top text-xs text-[#101010]/75">
                        {order.items.map((i, idx) => (
                          <p key={idx}>
                            {i.name}{" "}
                            <span className="font-semibold text-[#103B68]">
                              ×{i.quantity}
                            </span>
                          </p>
                        ))}
                      </td>
                      <td className="px-5 py-4 align-top font-bold text-[#101010]">
                        {formatPrice(order.total)}
                        <span className="block text-[11px] font-normal text-[#101010]/50">
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <div className="flex items-center gap-1.5">
                          <a
                            href={`tel:${order.phone}`}
                            title="Call customer"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF6FB] text-[#103B68] transition hover:bg-[#103B68] hover:text-white"
                          >
                            <Phone className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={`https://wa.me/${cleanDigits}?text=${waText}`}
                            target="_blank"
                            rel="noreferrer"
                            title="WhatsApp order update"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleUpdateOrderStatus(
                              order._id,
                              e.target.value as OrderStatus
                            )
                          }
                          className="rounded-lg border border-[#101010]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#101010] outline-none focus:border-[#103B68]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
                {filteredOrders.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-10 text-center text-[#101010]/55"
                    >
                      No orders match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : tab === "products" ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Add / Edit Product Form */}
          <form
            onSubmit={handleSaveProduct}
            className="space-y-4 rounded-2xl border border-[#101010]/10 bg-white p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-[#103B68]">
                {editingProductId ? (
                  <Pencil className="h-4 w-4 text-[#16A6A5]" />
                ) : (
                  <Plus className="h-4 w-4 text-[#16A6A5]" />
                )}
                {editingProductId ? "Edit Product" : "Add New Product"}
              </h2>
              {editingProductId && (
                <button
                  type="button"
                  onClick={resetProductForm}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#101010]/60 hover:text-[#101010]"
                >
                  <X className="h-3.5 w-3.5" /> Cancel
                </button>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. NeckRelief Pro Shiatsu Wrap"
                className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-sm outline-none focus:border-[#103B68]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                Subtitle
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Deep Infrared Heat & Cervical Relief"
                className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-sm outline-none focus:border-[#103B68]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as (typeof CATEGORIES)[number])
                  }
                  className="w-full rounded-xl border border-[#101010]/20 bg-white px-3 py-2 text-sm outline-none focus:border-[#103B68]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                  Badge
                </label>
                <input
                  type="text"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-sm outline-none focus:border-[#103B68]"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                  Sale Price (Rs.) *
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-sm outline-none focus:border-[#103B68]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                  Compare-At Price
                </label>
                <input
                  type="number"
                  value={compareAtPrice}
                  onChange={(e) => setCompareAtPrice(e.target.value)}
                  className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-sm outline-none focus:border-[#103B68]"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#103B68]">
                Product Image (Upload or URL)
              </label>
              <div className="flex items-center gap-3">
                <img
                  src={image || "/images/knee-massager.svg"}
                  alt="Preview"
                  className="h-14 w-14 shrink-0 rounded-lg border border-[#101010]/10 bg-[#F2F2F2] object-cover"
                />
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#103B68]/25 bg-[#FBFBFB] px-3.5 py-2 text-xs font-semibold text-[#103B68] hover:bg-[#eef9f9]">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingProductImg ? "Uploading..." : "Upload Image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploadingProductImg}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        uploadImageFile(file, setImage, setUploadingProductImg);
                      }
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/uploads/... or https://..."
                className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-xs outline-none focus:border-[#103B68]"
              />
              <select
                value={
                  IMAGE_PRESETS.some((p) => p.value === image) ? image : ""
                }
                onChange={(e) => {
                  if (e.target.value) setImage(e.target.value);
                }}
                className="w-full rounded-xl border border-[#101010]/15 bg-[#FBFBFB] px-3 py-1.5 text-xs text-[#101010]/70 outline-none"
              >
                <option value="">Or choose a default preset...</option>
                {IMAGE_PRESETS.map((img) => (
                  <option key={img.value} value={img.value}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                Short Description
              </label>
              <textarea
                rows={2}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Targets everyday comfort and relaxation..."
                className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-sm outline-none focus:border-[#103B68]"
              />
            </div>
            <button
              type="submit"
              disabled={uploadingProductImg}
              className="w-full rounded-[16px] bg-[#101010] py-3 text-sm font-medium text-white transition hover:bg-[#103B68] disabled:opacity-60"
            >
              {editingProductId ? "Update Product" : "Save Product"}
            </button>
          </form>

          {/* Product List */}
          <div className="space-y-3 lg:col-span-7">
            {products.map((prod) => (
              <div
                key={prod._id}
                className={`flex items-center justify-between gap-4 rounded-2xl border bg-white p-4 ${
                  editingProductId === prod._id
                    ? "border-[#16A6A5] ring-1 ring-[#16A6A5]/30"
                    : "border-[#101010]/10"
                }`}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-14 w-16 rounded-lg bg-[#F2F2F2] object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#101010]">
                      {prod.name}
                    </p>
                    <p className="text-xs text-[#101010]/60">
                      {prod.category} •{" "}
                      <strong className="text-[#103B68]">
                        {formatPrice(prod.price)}
                      </strong>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleStartEditProduct(prod)}
                    aria-label="Edit product"
                    className="rounded-lg p-2 text-[#103B68]/70 hover:bg-[#eef9f9] hover:text-[#103B68]"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(prod._id)}
                    aria-label="Delete product"
                    className="rounded-lg p-2 text-[#101010]/40 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : tab === "slider" ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Add / Edit Hero Slide Form */}
          <form
            onSubmit={handleSaveSlide}
            className="space-y-4 rounded-2xl border border-[#101010]/10 bg-white p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-[#103B68]">
                {editingSlideId ? (
                  <Pencil className="h-4 w-4 text-[#16A6A5]" />
                ) : (
                  <Plus className="h-4 w-4 text-[#16A6A5]" />
                )}
                {editingSlideId ? "Edit Hero Slide" : "Add Homepage Slide"}
              </h2>
              {editingSlideId && (
                <button
                  type="button"
                  onClick={resetSlideForm}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#101010]/60 hover:text-[#101010]"
                >
                  <X className="h-3.5 w-3.5" /> Cancel
                </button>
              )}
            </div>

            {/* Desktop Banner Image (Horizontal / Laptop) */}
            <div className="space-y-2 rounded-xl border border-[#101010]/10 bg-[#FBFBFB] p-3.5">
              <label className="block text-xs font-semibold text-[#103B68]">
                Desktop / Laptop Banner (Horizontal) *
              </label>
              <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-lg border border-[#101010]/10 bg-[#101010]">
                {slideImage ? (
                  <img
                    src={slideImage}
                    alt="Desktop banner preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-xs text-white/50">
                    No desktop image uploaded yet
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#103B68]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#103B68] hover:bg-[#eef9f9]">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingSlideImg ? "Uploading..." : "Upload Desktop Image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploadingSlideImg}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        uploadImageFile(file, setSlideImage, setUploadingSlideImg);
                      }
                      e.target.value = "";
                    }}
                  />
                </label>
                <span className="text-[11px] text-[#101010]/50">
                  Recommended: 1920×650
                </span>
              </div>
              <input
                type="text"
                required
                value={slideImage}
                onChange={(e) => setSlideImage(e.target.value)}
                placeholder="/uploads/... or https://..."
                className="w-full rounded-xl border border-[#101010]/20 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#103B68]"
              />
            </div>

            {/* Mobile Banner Image (Vertical / Phone) */}
            <div className="space-y-2 rounded-xl border border-[#101010]/10 bg-[#FBFBFB] p-3.5">
              <label className="block text-xs font-semibold text-[#103B68]">
                Mobile / Phone Banner (Vertical / Tall) *
              </label>
              <div className="flex items-center gap-3">
                <div className="relative flex h-28 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#101010]/10 bg-[#101010] text-center">
                  {slideMobileImage ? (
                    <img
                      src={slideMobileImage}
                      alt="Mobile banner preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="px-1 text-[10px] leading-tight text-white/50">
                      No mobile image
                    </span>
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#103B68]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#103B68] hover:bg-[#eef9f9]">
                    <Upload className="h-3.5 w-3.5" />
                    {uploadingMobileSlideImg
                      ? "Uploading..."
                      : "Upload Mobile Image"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingMobileSlideImg}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          uploadImageFile(
                            file,
                            setSlideMobileImage,
                            setUploadingMobileSlideImg
                          );
                        }
                        e.target.value = "";
                      }}
                    />
                  </label>
                  <p className="text-[11px] text-[#101010]/50">
                    Tall portrait image for phones (e.g. 900×1200)
                  </p>
                </div>
              </div>
              <input
                type="text"
                required
                value={slideMobileImage}
                onChange={(e) => setSlideMobileImage(e.target.value)}
                placeholder="Upload mobile image or paste URL..."
                className="w-full rounded-xl border border-[#101010]/20 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#103B68]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                Banner Label (Admin Reference Only)
              </label>
              <input
                type="text"
                value={slideHeading}
                onChange={(e) => setSlideHeading(e.target.value)}
                placeholder="e.g. Summer Sale Knee Banner"
                className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-sm outline-none focus:border-[#103B68]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                Click Link (Where Banner Navigates)
              </label>
              <input
                type="text"
                value={slideCtaHref}
                onChange={(e) => setSlideCtaHref(e.target.value)}
                placeholder="/shop"
                className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-sm outline-none focus:border-[#103B68]"
              />
            </div>

            <div className="grid grid-cols-2 items-center gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                  Display Order
                </label>
                <input
                  type="number"
                  min={1}
                  value={slideOrder}
                  onChange={(e) => setSlideOrder(e.target.value)}
                  className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2 text-sm outline-none focus:border-[#103B68]"
                />
              </div>
              <label className="mt-5 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#103B68]">
                <input
                  type="checkbox"
                  checked={slideActive}
                  onChange={(e) => setSlideActive(e.target.checked)}
                  className="h-4 w-4 rounded border-[#101010]/30 accent-[#103B68]"
                />
                Visible on homepage
              </label>
            </div>

            <button
              type="submit"
              disabled={uploadingSlideImg || uploadingMobileSlideImg}
              className="w-full rounded-[16px] bg-[#101010] py-3 text-sm font-medium text-white transition hover:bg-[#103B68] disabled:opacity-60"
            >
              {editingSlideId ? "Update Slide" : "Add Slide"}
            </button>
          </form>

          {/* Existing Slides List */}
          <div className="space-y-3 lg:col-span-7">
            {slides.map((slide) => (
              <div
                key={slide._id}
                className={`flex flex-col justify-between gap-4 rounded-2xl border bg-white p-4 sm:flex-row sm:items-center ${
                  editingSlideId === slide._id
                    ? "border-[#16A6A5] ring-1 ring-[#16A6A5]/30"
                    : "border-[#101010]/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Desktop Thumbnail */}
                  <div className="flex flex-col items-center gap-1">
                    <img
                      src={slide.image}
                      alt={`Desktop: ${slide.alt || slide.heading}`}
                      className="h-14 w-24 shrink-0 rounded-lg border border-[#101010]/10 bg-[#101010] object-cover"
                    />
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider text-[#101010]/55">
                      Desktop
                    </span>
                  </div>
                  {/* Mobile Thumbnail */}
                  <div className="flex flex-col items-center gap-1">
                    <img
                      src={slide.mobileImage || slide.image}
                      alt={`Mobile: ${slide.alt || slide.heading}`}
                      className="h-14 w-10 shrink-0 rounded-lg border border-[#101010]/10 bg-[#101010] object-cover"
                    />
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider text-[#101010]/55">
                      Mobile
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#F2F2F2] px-1.5 py-0.5 text-[10px] font-bold text-[#103B68]">
                        #{slide.order}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          slide.active
                            ? "bg-[#eef9f9] text-[#108474]"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {slide.active ? "Active" : "Hidden"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#101010]">
                      {slide.heading}
                    </p>
                    <p className="line-clamp-1 text-xs text-[#101010]/60">
                      Link: {slide.ctaHref || "/shop"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => handleToggleSlideActive(slide)}
                    title={slide.active ? "Hide slide" : "Show slide"}
                    className="rounded-lg p-2 text-[#101010]/55 hover:bg-[#F2F2F2] hover:text-[#103B68]"
                  >
                    {slide.active ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStartEditSlide(slide)}
                    aria-label="Edit slide"
                    className="rounded-lg p-2 text-[#103B68]/70 hover:bg-[#eef9f9] hover:text-[#103B68]"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSlide(slide._id)}
                    aria-label="Delete slide"
                    className="rounded-lg p-2 text-[#101010]/40 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            {slides.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#101010]/20 bg-white p-10 text-center text-sm text-[#101010]/55">
                No slides configured yet. Add your first homepage banner on the
                left!
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Meta Pixel & Tracking Form */}
          <form
            onSubmit={handleSaveSettings}
            className="space-y-5 rounded-2xl border border-[#101010]/10 bg-white p-6 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-base font-bold text-[#103B68]">
                  <Code2 className="h-4 w-4 text-[#16A6A5]" />
                  Facebook Meta Pixel &amp; Analytics
                </h2>
                <p className="mt-1 text-xs text-[#101010]/60">
                  Paste your Meta Pixel ID below — it automatically fires
                  PageView across every page of your store.
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                  metaPixelEnabled && metaPixelId.trim()
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {metaPixelEnabled && metaPixelId.trim() ? "Active" : "Inactive"}
              </span>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#103B68]">
                Facebook Meta Pixel ID
              </label>
              <input
                type="text"
                value={metaPixelId}
                onChange={(e) => setMetaPixelId(e.target.value)}
                placeholder="e.g. 1234567890123456"
                className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#103B68]"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#103B68]/15 bg-[#EEF6FB]/70 px-4 py-3">
              <div>
                <p className="text-xs font-bold text-[#103B68]">
                  Enable Meta Pixel Tracking
                </p>
                <p className="text-[11px] text-[#101010]/60">
                  Automatically inject fbevents.js &amp; track PageView events
                </p>
              </div>
              <input
                type="checkbox"
                checked={metaPixelEnabled}
                onChange={(e) => setMetaPixelEnabled(e.target.checked)}
                className="h-4 w-4 accent-[#103B68]"
              />
            </label>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#103B68]">
                Google Analytics 4 ID (Optional)
              </label>
              <input
                type="text"
                value={googleAnalyticsId}
                onChange={(e) => setGoogleAnalyticsId(e.target.value)}
                placeholder="e.g. G-XXXXXXXXXX"
                className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#103B68]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#103B68]">
                Support WhatsApp Number
              </label>
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-[#101010]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#103B68]"
              />
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="w-full rounded-[14px] bg-[#103B68] py-3 text-sm font-semibold text-white transition hover:bg-[#0b2a4b] disabled:opacity-60"
            >
              {savingSettings ? "Saving..." : "Save Tracking Settings"}
            </button>
          </form>

          {/* Ready-to-Copy Pixel Snippet Preview */}
          <div className="space-y-4 rounded-2xl border border-[#101010]/10 bg-white p-6 lg:col-span-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#103B68]">
                  Generated Meta Pixel Code
                </h3>
                <p className="text-xs text-[#101010]/60">
                  Preview or copy the exact Meta Pixel script injected on your
                  storefront.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyPixelSnippet}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#103B68]/20 bg-[#EEF6FB] px-3.5 py-1.5 text-xs font-semibold text-[#103B68] transition hover:bg-[#103B68] hover:text-white"
              >
                {copiedPixel ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Code
                  </>
                )}
              </button>
            </div>

            <pre className="max-h-[320px] overflow-x-auto rounded-xl bg-[#0F223A] p-4 text-[11.5px] leading-relaxed text-[#8AD6BD]">
              <code>{pixelSnippet}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
