import { NextResponse } from "next/server";
import { updateLeadStatus } from "@/lib/dataStore";
import type { LeadStatus } from "@/models/Lead";

const VALID_STATUSES: LeadStatus[] = [
  "New Lead",
  "Contacted",
  "Converted",
  "Closed",
];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const status = body.status as LeadStatus;

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Invalid lead status" },
        { status: 400 }
      );
    }

    const updated = await updateLeadStatus(id, status, body.orderNumber);
    if (!updated) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ lead: updated });
  } catch (error) {
    console.error("PATCH /api/leads/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update lead" },
      { status: 500 }
    );
  }
}
