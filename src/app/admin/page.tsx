"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Database,
  DollarSign,
  Package,
  Plus,
  RefreshCw,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import type { ProductItem } from "@/lib/seedData";
import type { OrderRecord, OrderStatus } from "@/models/Order";
import { formatPrice } from "@/lib/siteConfig";

const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Dispatched",
  "Delivered",
  "Cancelled",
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
  const [tab, setTab] = useState<"orders" | "products">("orders");
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [source, setSource] = useState<"mongodb" | "demo">("demo");
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");

  // New Product Form State
  const [name, setName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("Knee & Joint");
  const [price, setPrice] = useState("6999");
  const [compareAtPrice, setCompareAtPrice] = useState("10999");
  const [badge, setBadge] = useState("New Arrival");
  const [image, setImage] = useState("/images/knee-massager.svg");
  const [shortDescription, setShortDescription] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [prodRes, ordRes] = await Promise.all([
        fetch("/api/products"),
        fetch("/api/orders"),
      ]);
      const prodData = await prodRes.json();
      const ordData = await ordRes.json();
      setProducts(prodData.products || []);
      setOrders(ordData.orders || []);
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
  const pendingCount = orders.filter((o) => o.status === "Pending").length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
            Store Management Portal
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            Admin Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
              source === "mongodb"
                ? "bg-emerald-100 text-emerald-800"
                : "bg-amber-100 text-amber-900"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            {source === "mongodb"
              ? "MongoDB Connected"
              : "Demo Mode (Set MONGODB_URI in .env.local)"}
          </span>

          <button
            onClick={handleSeed}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Seed Sample Products
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50 px-4 py-2.5 text-xs font-semibold text-brand-900">
          {statusMessage}
        </div>
      )}

      {/* KPI Cards */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Gross Revenue</span>
            <DollarSign className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {formatPrice(totalRevenue)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Total Orders</span>
            <ShoppingCart className="h-4 w-4 text-brand-700" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {orders.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Pending COD Orders</span>
            <RefreshCw className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {pendingCount}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Active Products</span>
            <Package className="h-4 w-4 text-brand-700" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {products.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setTab("orders")}
          className={`rounded-full px-5 py-2 text-sm font-bold transition ${
            tab === "orders"
              ? "bg-brand-900 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Orders ({orders.length})
        </button>
        <button
          onClick={() => setTab("products")}
          className={`rounded-full px-5 py-2 text-sm font-bold transition ${
            tab === "products"
              ? "bg-brand-900 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Products ({products.length})
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-slate-500">
          Loading store data...
        </div>
      ) : tab === "orders" ? (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">City</th>
                <th className="px-5 py-3.5">Items</th>
                <th className="px-5 py-3.5">Total</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-bold text-brand-900">
                    {order.orderNumber}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-slate-500">{order.phone}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-700">{order.city}</td>
                  <td className="px-5 py-4 text-xs text-slate-600">
                    {order.items
                      .map((i) => `${i.name} (×${i.quantity})`)
                      .join(", ")}
                  </td>
                  <td className="px-5 py-4 font-bold text-slate-900">
                    {formatPrice(order.total)}
                    <span className="block text-[11px] font-normal text-slate-400">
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
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-brand-600"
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
                    className="px-5 py-10 text-center text-slate-500"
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
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Plus className="h-4 w-4 text-brand-700" />
              Add New Product
            </h2>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. NeckRelief Pro Shiatsu Wrap"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-brand-600"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Subtitle
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Deep Infrared Heat & Cervical Relief"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-brand-600"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as (typeof CATEGORIES)[number])
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Badge
                </label>
                <input
                  type="text"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-brand-600"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Sale Price (PKR) *
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-brand-600"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Compare-At Price
                </label>
                <input
                  type="number"
                  value={compareAtPrice}
                  onChange={(e) => setCompareAtPrice(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-brand-600"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Product Image
              </label>
              <select
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600"
              >
                {IMAGE_PRESETS.map((img) => (
                  <option key={img.value} value={img.value}>
                    {img.label} ({img.value})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Short Description
              </label>
              <textarea
                rows={2}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Targets neck stiffness and upper shoulder tension..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-brand-600"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-brand-900 py-3 text-sm font-bold text-white hover:bg-brand-800"
            >
              Save Product
            </button>
          </form>

          {/* Product List */}
          <div className="space-y-3 lg:col-span-7">
            {products.map((prod) => (
              <div
                key={prod._id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-14 w-16 rounded-xl bg-brand-50 object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {prod.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {prod.category} •{" "}
                      <strong className="text-brand-900">
                        {formatPrice(prod.price)}
                      </strong>
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteProduct(prod._id)}
                  aria-label="Delete product"
                  className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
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
