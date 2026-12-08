"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Database,
  DollarSign,
  MessageCircle,
  Package,
  Phone,
  PhoneCall,
  Plus,
  RefreshCw,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import type { ProductItem } from "@/lib/seedData";
import type { OrderRecord, OrderStatus } from "@/models/Order";
import type { LeadRecord, LeadStatus } from "@/models/Lead";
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
  const [tab, setTab] = useState<"leads" | "orders" | "products">("leads");
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [source, setSource] = useState<"mongodb" | "demo">("demo");
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");

  // New Product Form State
  const [name, setName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("Knee & Joint");
  const [price, setPrice] = useState("2499");
  const [compareAtPrice, setCompareAtPrice] = useState("4999");
  const [badge, setBadge] = useState("Sale");
  const [image, setImage] = useState("/images/knee-massager.svg");
  const [shortDescription, setShortDescription] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [prodRes, ordRes, leadRes] = await Promise.all([
        fetch("/api/products"),
        fetch("/api/orders"),
        fetch("/api/leads"),
      ]);
      const prodData = await prodRes.json();
      const ordData = await ordRes.json();
      const leadData = await leadRes.json();
      setProducts(prodData.products || []);
      setOrders(ordData.orders || []);
      setLeads(leadData.leads || []);
      setSource(prodData.source || "demo");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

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

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        subtitle,
        category,
        price: Number(price),
        compareAtPrice: Number(compareAtPrice),
        badge,
        image,
        shortDescription,
        featured: true,
      }),
    });

    if (res.ok) {
      setName("");
      setSubtitle("");
      setShortDescription("");
      setStatusMessage("Product added to catalog!");
      await loadData();
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p._id !== id));
      setStatusMessage("Product removed.");
    }
  };

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const newLeadsCount = leads.filter((l) => l.status === "New Lead").length;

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
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#101010]/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#101010]/10 bg-[#FBFBFB] text-xs uppercase text-[#101010]/60">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">City</th>
                <th className="px-5 py-3.5">Items</th>
                <th className="px-5 py-3.5">Total</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101010]/10">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-[#FBFBFB]">
                  <td className="px-5 py-4 font-bold text-[#103B68]">
                    {order.orderNumber}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#101010]">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-[#101010]/60">{order.phone}</p>
                  </td>
                  <td className="px-5 py-4 text-[#101010]/80">{order.city}</td>
                  <td className="px-5 py-4 text-xs text-[#101010]/70">
                    {order.items
                      .map((i) => `${i.name} (×${i.quantity})`)
                      .join(", ")}
                  </td>
                  <td className="px-5 py-4 font-bold text-[#101010]">
                    {formatPrice(order.total)}
                    <span className="block text-[11px] font-normal text-[#101010]/50">
                      {order.paymentMethod}
                    </span>
                  </td>
                  <td className="px-5 py-4">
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
              ))}
              {orders.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-[#101010]/55"
                  >
                    No orders yet. Place a test order from Checkout!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Add Product Form */}
          <form
            onSubmit={handleCreateProduct}
            className="space-y-4 rounded-2xl border border-[#101010]/10 bg-white p-6 lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 text-base font-bold text-[#103B68]">
              <Plus className="h-4 w-4 text-[#16A6A5]" />
              Add New Product
            </h2>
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
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#103B68]">
                Product Image
              </label>
              <select
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full rounded-xl border border-[#101010]/20 bg-white px-3 py-2 text-sm outline-none focus:border-[#103B68]"
              >
                {IMAGE_PRESETS.map((img) => (
                  <option key={img.value} value={img.value}>
                    {img.label} ({img.value})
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
              className="w-full rounded-[16px] bg-[#101010] py-3 text-sm font-medium text-white transition hover:bg-[#103B68]"
            >
              Save Product
            </button>
          </form>

          {/* Product List */}
          <div className="space-y-3 lg:col-span-7">
            {products.map((prod) => (
              <div
                key={prod._id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#101010]/10 bg-white p-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-14 w-16 bg-[#F2F2F2] object-cover"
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
                <button
                  type="button"
                  onClick={() => handleDeleteProduct(prod._id)}
                  aria-label="Delete product"
                  className="rounded-lg p-2 text-[#101010]/40 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
