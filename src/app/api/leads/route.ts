import { NextResponse } from "next/server";
import { createLead, listLeads } from "@/lib/dataStore";

export async function GET() {
  try {
    const result = await listLeads();
    return NextResponse.json(result);
  } catch (error) {
    console.error("GET /api/leads error:", error);
    return NextResponse.json(
      { error: "Failed to load phone leads" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawPhone = String(body.phone || "").trim();

    if (rawPhone.replace(/\D/g, "").length < 8) {
      return NextResponse.json(
        { error: "Please enter a valid mobile number (at least 8 digits)." },
        { status: 400 }
      );
    }

    const items = Array.isArray(body.items) ? body.items : [];
    const subtotal =
      typeof body.subtotal === "number"
        ? body.subtotal
        : items.reduce(
            (sum: number, item: { price?: number; quantity?: number }) =>
              sum + Number(item.price || 0) * Number(item.quantity || 1),
            0
          );

    const result = await createLead({
      phone: rawPhone,
      items,
      subtotal,
      source: body.source ? String(body.source) : "Add to Cart Checkout",
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("POST /api/leads error:", error);
    return NextResponse.json(
      { error: "Failed to save phone number" },
      { status: 500 }
    );
  }
}
