import { apiError, apiSuccess } from "@/lib/api-utils";
import { env } from "@/lib/env";
import { listSharePointListItems } from "@/lib/microsoft-graph";

export const runtime = "nodejs";

export async function GET() {
  try {
    const items = await listSharePointListItems(env.rentTrackingList());
    return apiSuccess({ tracking: items });
  } catch (error) {
    console.error("Tracking list error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to load tracking data.";
    return apiError(message, 500);
  }
}
