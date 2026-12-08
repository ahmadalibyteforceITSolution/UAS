import { NextRequest, NextResponse } from "next/server";
import { deleteProductById, updateProductById } from "@/lib/dataStore";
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
    if (body.name !== undefined) update.name = String(body.name).trim();
    if (body.subtitle !== undefined) update.subtitle = String(body.subtitle).trim();
    if (body.category !== undefined) update.category = body.category;
    if (body.price !== undefined) update.price = Number(body.price);
    if (body.compareAtPrice !== undefined)
      update.compareAtPrice = Number(body.compareAtPrice);
    if (body.badge !== undefined) update.badge = String(body.badge).trim();
    if (body.image !== undefined) {
      const img = String(body.image).trim();
      update.image = img;
      update.gallery = [img];
    }
    if (body.shortDescription !== undefined) {
      const desc = String(body.shortDescription).trim();
      update.shortDescription = desc;
      update.description = desc;
    }
    if (body.stock !== undefined) update.stock = Number(body.stock);
    if (body.featured !== undefined) update.featured = Boolean(body.featured);

    const updated = await updateProductById(id, update);
    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ product: updated }, { status: 200 });
  } catch (error) {
    console.error("PATCH /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update product" },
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
    const deleted = await deleteProductById(id);
    if (!deleted) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
