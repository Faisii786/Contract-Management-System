import { apiError, apiSuccess } from "@/lib/api-utils";
import { env } from "@/lib/env";
import { listLibraryFiles } from "@/lib/microsoft-graph";

export const runtime = "nodejs";

export async function GET() {
  try {
    const files = await listLibraryFiles(env.rentContractsLibrary());
    return apiSuccess({ contracts: files });
  } catch (error) {
    console.error("Contracts list error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to load contracts.";
    return apiError(message, 500);
  }
}
