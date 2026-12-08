import { NextRequest, NextResponse } from "next/server";
import { createOrder, listOrders } from "@/lib/dataStore";
import { siteConfig } from "@/lib/siteConfig";

export async function GET() {
  try {
    const result = await listOrders();
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to load orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerName,
      phone,
      email,
      city,
      address,
      notes,
      paymentMethod,
      items,
      discount = 0,
    } = body;

    if (
      !customerName?.trim() ||
      !phone?.trim() ||
      !city?.trim() ||
      !address?.trim() ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "Please fill in all required shipping details and cart items." },
        { status: 400 }
      );
    }

    const subtotal = items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + Number(item.price) * Number(item.quantity),
      0
    );
    const parsedDiscount = Math.max(0, Number(discount) || 0);
    const shippingFee =
      subtotal >= siteConfig.freeShippingThreshold
        ? 0
        : siteConfig.standardShippingFee;
    const total = Math.max(0, subtotal - parsedDiscount + shippingFee);

    const result = await createOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email?.trim() || undefined,
      city: city.trim(),
      address: address.trim(),
      notes: notes?.trim() || undefined,
      paymentMethod: paymentMethod === "Bank Transfer" ? "Bank Transfer" : "COD",
      items,
      subtotal,
      shippingFee,
      discount: parsedDiscount,
      total,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to place order" },
      { status: 500 }
    );
  }
}
