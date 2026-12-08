import { NextRequest, NextResponse } from "next/server";
import { createSlide, listSlides } from "@/lib/dataStore";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET(request: NextRequest) {
  try {
    const onlyActive = request.nextUrl.searchParams.get("active") === "true";
    const result = await listSlides(onlyActive);
    return NextResponse.json(result);
  } catch (error) {
    console.error("GET /api/slides error:", error);
    return NextResponse.json(
      { error: "Failed to load slider images" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { error: "Admin authentication required." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const image = String(body.image || "").trim();
    const mobileImage = String(body.mobileImage || "").trim();
    const heading = String(body.heading || "Hero Banner").trim();

    if (!image && !mobileImage) {
      return NextResponse.json(
        { error: "Please upload at least a desktop or mobile banner image." },
        { status: 400 }
      );
    }

    const desktopImg = image || mobileImage;
    const result = await createSlide({
      image: desktopImg,
      mobileImage: mobileImage || desktopImg,
      heading,
      subheading: String(body.subheading || "").trim(),
      ctaLabel: String(body.ctaLabel || "Shop Now").trim(),
      ctaHref: String(body.ctaHref || "/shop").trim(),
      alt: String(body.alt || heading).trim(),
      order: Number(body.order) || 1,
      active: body.active !== false,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("POST /api/slides error:", error);
    return NextResponse.json(
      { error: "Failed to create slide" },
      { status: 500 }
    );
  }
}
