import { NextRequest } from "next/server";
import { apiError, apiSuccess, validateSignerEmails } from "@/lib/api-utils";
import { env } from "@/lib/env";
import { DOCUMENT_TYPES, SIGNING_MODES } from "@/lib/sharepoint-columns";
import {
  buildRentContractMetadata,
  updateFileMetadata,
  uploadFileToLibrary,
} from "@/lib/microsoft-graph";

export const runtime = "nodejs";

const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const signerEmails = String(formData.get("signerEmails") ?? "").trim();
    const documentType = String(formData.get("documentType") ?? "Rent Contract").trim();
    const signingMode = String(formData.get("signingMode") ?? "Sequential").trim();

    if (!(file instanceof File)) {
      return apiError("A PDF file is required.", 400);
    }

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      return apiError("Only PDF files are allowed.", 400);
    }

    if (file.size === 0) {
      return apiError("The uploaded file is empty.", 400);
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return apiError("File size must be 25 MB or less.", 400);
    }

    const emailError = validateSignerEmails(signerEmails);
    if (emailError) {
      return apiError(emailError, 400);
    }

    if (!(DOCUMENT_TYPES as readonly string[]).includes(documentType)) {
      return apiError("Invalid document type.", 400);
    }

    if (!(SIGNING_MODES as readonly string[]).includes(signingMode)) {
      return apiError("Signing mode must be Sequential or Parallel.", 400);
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const libraryName = env.rentContractsLibrary();

    const uploaded = await uploadFileToLibrary(libraryName, file.name, buffer);

    await updateFileMetadata(
      libraryName,
      uploaded.id,
      buildRentContractMetadata({
        signerEmails,
        documentType,
        signingMode,
      }),
    );

    return apiSuccess({
      message:
        "Your contract was uploaded successfully. Signers will be notified shortly.",
      file: {
        id: uploaded.id,
        name: uploaded.name,
      },
    });
  } catch (error) {
    console.error("Upload error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to upload contract.";
    return apiError(message, 500);
  }
}
