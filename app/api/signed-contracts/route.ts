import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/api-utils";
import { env } from "@/lib/env";
import {
  getDownloadUrl,
  listSignedContractFiles,
} from "@/lib/microsoft-graph";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const itemId = request.nextUrl.searchParams.get("itemId");

    if (itemId) {
      const { downloadUrl, fileName } = await getDownloadUrl(
        env.signedContractsLibrary(),
        itemId,
      );
      return apiSuccess({ downloadUrl, fileName });
    }

    const files = await listSignedContractFiles(env.signedContractsLibrary());
    return apiSuccess({ signedContracts: files });
  } catch (error) {
    console.error("Signed contracts error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Failed to load signed contracts.";
    return apiError(message, 500);
  }
}
