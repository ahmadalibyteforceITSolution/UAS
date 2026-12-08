import { NextResponse } from "next/server";
import { seedProductsToMongo } from "@/lib/dataStore";

export async function POST() {
  try {
    const result = await seedProductsToMongo();
    return NextResponse.json(
      {
        message:
          result.source === "mongodb"
            ? `Seeded ${result.count} products into MongoDB.`
            : `Reset ${result.count} demo products (add MONGODB_URI in .env.local to persist in MongoDB).`,
        ...result,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database" },
      { status: 500 }
    );
  }
}
