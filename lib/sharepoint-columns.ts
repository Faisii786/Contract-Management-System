/**
 * SharePoint internal column names (NOT display names).
 *
 * Display names like "Signer Emails" often map to internal names like "SignerEmails"
 * or "Signer_x0020_Emails". Replace every placeholder below with the actual internal
 * name from your SharePoint library/list column settings.
 *
 * How to find internal names:
 * 1. Open list/library settings → click a column
 * 2. Check the URL: Field=YourInternalName
 * 3. Or use Graph: GET /sites/{site-id}/lists/{list-id}/columns
 */

/** Rent Contracts document library metadata columns */
export const RENT_CONTRACTS_COLUMNS = {
  /** Display: Signer Emails → REPLACE with your internal name */
  signerEmails: "SignerEmails",
  /** Display: Document Type → REPLACE with your internal name */
  documentType: "DocumentType",
  /** Display: Signing Mode → REPLACE with your internal name */
  signingMode: "SigningMode",
  /** Display: Signature Status → REPLACE with your internal name */
  signatureStatus: "SignatureStatus",
  /** Display: Agreement ID → REPLACE with your internal name */
  agreementId: "AgreementId",
  /** Display: Sent Date → REPLACE with your internal name */
  sentDate: "SentDate",
} as const;

/** Rent Tracking list columns */
export const RENT_TRACKING_COLUMNS = {
  /** Display: Contract File Name → REPLACE with your internal name */
  contractFileName: "ContractFileName",
  /** Display: Agreement ID → REPLACE with your internal name */
  agreementId: "AgreementId",
  /** Display: Signer Email → REPLACE with your internal name */
  signerEmail: "SignerEmail",
  /** Display: Signing Order → REPLACE with your internal name */
  signingOrder: "SigningOrder",
  /** Display: Signing Mode → REPLACE with your internal name */
  signingMode: "SigningMode",
  /** Display: Signer Status → REPLACE with your internal name */
  signerStatus: "SignerStatus",
  /** Display: Last Checked → REPLACE with your internal name */
  lastChecked: "LastChecked",
  /** Display: Remarks → REPLACE with your internal name */
  remarks: "Remarks",
} as const;

/** Signature Status choices (SharePoint default: Draft) */
export const SIGNATURE_STATUSES = [
  "Completed",
  "Rejected",
  "Expired",
  "Cancelled",
  "Ready for Signature",
  "Draft",
  "Sent",
] as const;

export type SignatureStatus = (typeof SIGNATURE_STATUSES)[number];

/** Written to SharePoint when a contract is first uploaded */
export const SIGNATURE_STATUS_ON_UPLOAD: SignatureStatus = "Draft";

/** Document Type choices (SharePoint default: Rent Contract) */
export const DOCUMENT_TYPES = [
  "Rent Contract",
  "NDA",
  "Renewal",
  "Approval",
  "Other",
] as const;

export type DocumentType = (typeof DOCUMENT_TYPES)[number];

export const DEFAULT_DOCUMENT_TYPE: DocumentType = "Rent Contract";

/** Signing Mode choices (SharePoint default: Sequential) */
export const SIGNING_MODES = ["Sequential", "Parallel"] as const;

export type SigningMode = (typeof SIGNING_MODES)[number];

export const DEFAULT_SIGNING_MODE: SigningMode = "Sequential";

/** SharePoint default for Signer Emails column */
export const DEFAULT_SIGNER_EMAILS = "faisalaslam218@gmail.com";

export const SIGNATURE_STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All statuses" },
  ...SIGNATURE_STATUSES.map((status) => ({
    value: status.toLowerCase(),
    label: status,
  })),
];

export const SIGNING_MODE_FILTER_OPTIONS = [
  { value: "all", label: "All signing modes" },
  { value: "sequential", label: "Sequential" },
  { value: "parallel", label: "Parallel" },
];
