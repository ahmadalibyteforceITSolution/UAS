import { NextRequest, NextResponse } from "next/server";
import { findOrdersByQuery } from "@/lib/dataStore";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") ?? "";
    if (!q.trim()) {
      return NextResponse.json(
        { error: "Please enter an Order ID or phone number." },
        { status: 400 }
      );
    }
    const orders = await findOrdersByQuery(q);
    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.error("GET /api/orders/track error:", error);
    return NextResponse.json(
      { error: "Failed to track order" },
      { status: 500 }
    );
  }
}
