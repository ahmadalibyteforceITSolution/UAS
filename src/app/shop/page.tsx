import { listProducts } from "@/lib/dataStore";
import ShopCatalogClient from "@/components/ShopCatalogClient";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const { products } = await listProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
          MyoMed™ Collection
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
          At-Home Wellness & Recovery Devices
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Browse our full range of heated joint wraps, eye massagers, lumbar
          belts, and deep-tissue recovery tools—all backed by Cash on Delivery
          and a 1-year replacement warranty.
        </p>
      </div>

      <ShopCatalogClient
        initialProducts={products}
        initialCategory={params.category ?? "All"}
      />
    </div>
  );
}
