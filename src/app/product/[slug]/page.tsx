import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ChevronRight, Star } from "lucide-react";
import { getProductBySlug, listProducts } from "@/lib/dataStore";
import ProductDetailClient from "@/components/ProductDetailClient";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const { products } = await listProducts();
  const related = products.filter((p) => p._id !== product._id).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-500">
        <Link href="/" className="hover:text-brand-700">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-brand-700">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-slate-900">{product.name}</span>
      </nav>

      {/* Main Product Detail */}
      <ProductDetailClient product={product} />

      {/* Verified Reviews */}
      {product.reviews.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-12">
          <h2 className="text-xl font-extrabold text-slate-900">
            Verified Customer Reviews
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {product.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified Buyer
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  {rev.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {rev.comment}
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  {rev.author} • {rev.city} • {rev.date}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Devices */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-12">
          <h2 className="text-xl font-extrabold text-slate-900">
            Customers Also Bought
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
