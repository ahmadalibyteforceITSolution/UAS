import { NextRequest, NextResponse } from "next/server";
import { createProduct, listProducts } from "@/lib/dataStore";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") ?? undefined;
    const query = searchParams.get("q") ?? undefined;
    const featured = searchParams.get("featured") === "true";

    const result = await listProducts({ category, query, featured });
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to load products" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { error: "Admin authentication required." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      name,
      subtitle,
      category,
      price,
      compareAtPrice,
      badge,
      stock,
      featured,
      image,
      shortDescription,
      description,
    } = body;

    if (!name || !category || !price) {
      return NextResponse.json(
        { error: "Name, category, and price are required." },
        { status: 400 }
      );
    }

    const slug = `${String(name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}-${Date.now().toString().slice(-4)}`;

    const imgUrl = image?.trim() || "/images/knee-massager.svg";
    const parsedPrice = Number(price);
    const parsedCompare = Number(compareAtPrice) || Math.round(parsedPrice * 1.4);

    const result = await createProduct({
      slug,
      name: String(name).trim(),
      subtitle:
        String(subtitle || "").trim() ||
        "Clinical-Grade At-Home Relief & Recovery Device",
      category,
      price: parsedPrice,
      compareAtPrice: parsedCompare,
      badge: badge?.trim() || "New Arrival",
      rating: 4.9,
      reviewCount: 12,
      stock: Number(stock) || 25,
      featured: Boolean(featured),
      image: imgUrl,
      gallery: [imgUrl],
      shortDescription:
        String(shortDescription || "").trim() ||
        "Ergonomic, cordless therapy device designed for daily at-home comfort.",
      description:
        String(description || "").trim() ||
        "Physiotherapist-approved wireless wellness device featuring rapid heat therapy, intuitive controls, and a 1-year replacement warranty.",
      highlights: [
        "Cordless USB-C rechargeable battery",
        "Smart 15-minute auto shut-off timer",
        "1-Year Replacement Warranty & 30-Day Relief Trial",
      ],
      howItWorks: [
        "Position comfortably on the target area.",
        "Select your preferred therapy mode and intensity.",
        "Relax for 15 minutes daily for optimal recovery.",
      ],
      specs: [
        { label: "Power", value: "USB-C Rechargeable Battery" },
        { label: "Auto Timer", value: "15 Minutes Smart Safety Shut-Off" },
        { label: "Warranty", value: "1-Year Replacement Warranty" },
      ],
      reviews: [],
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
