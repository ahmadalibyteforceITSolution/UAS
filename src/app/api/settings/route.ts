import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getStoreSettings, updateStoreSettings } from "@/lib/dataStore";

export async function GET() {
  try {
    const { settings, source } = await getStoreSettings();
    return NextResponse.json({ settings, source });
  } catch (error) {
    console.error("GET /api/settings error:", error);
    return NextResponse.json(
      { error: "Failed to load store settings" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { settings, source } = await updateStoreSettings({
      metaPixelId: body.metaPixelId,
      metaPixelEnabled: body.metaPixelEnabled,
      googleAnalyticsId: body.googleAnalyticsId,
      whatsappNumber: body.whatsappNumber,
    });

    return NextResponse.json({ settings, source });
  } catch (error) {
    console.error("PATCH /api/settings error:", error);
    return NextResponse.json(
      { error: "Failed to update store settings" },
      { status: 500 }
    );
  }
}
