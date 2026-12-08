import { NextRequest, NextResponse } from "next/server";
import { deleteSlideById, updateSlideById } from "@/lib/dataStore";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { error: "Admin authentication required." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();

    const update: Record<string, unknown> = {};
    if (body.image !== undefined) update.image = String(body.image).trim();
    if (body.mobileImage !== undefined)
      update.mobileImage = String(body.mobileImage).trim();
    if (body.heading !== undefined) update.heading = String(body.heading).trim();
    if (body.subheading !== undefined) update.subheading = String(body.subheading).trim();
    if (body.ctaLabel !== undefined) update.ctaLabel = String(body.ctaLabel).trim();
    if (body.ctaHref !== undefined) update.ctaHref = String(body.ctaHref).trim();
    if (body.alt !== undefined) update.alt = String(body.alt).trim();
    if (body.order !== undefined) update.order = Number(body.order) || 1;
    if (body.active !== undefined) update.active = Boolean(body.active);

    const updated = await updateSlideById(id, update);
    if (!updated) {
      return NextResponse.json({ error: "Slide not found" }, { status: 404 });
    }

    return NextResponse.json({ slide: updated }, { status: 200 });
  } catch (error) {
    console.error("PATCH /api/slides/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update slide" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { error: "Admin authentication required." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const deleted = await deleteSlideById(id);
    if (!deleted) {
      return NextResponse.json({ error: "Slide not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/slides/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete slide" },
      { status: 500 }
    );
  }
}
