function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  microsoftTenantId: () => requireEnv("MICROSOFT_TENANT_ID"),
  microsoftClientId: () => requireEnv("MICROSOFT_CLIENT_ID"),
  microsoftClientSecret: () => requireEnv("MICROSOFT_CLIENT_SECRET"),
  sharepointHostname: () =>
    process.env.SHAREPOINT_HOSTNAME ??
    "internationalrecruitment.sharepoint.com",
  sharepointSitePath: () =>
    process.env.SHAREPOINT_SITE_PATH ?? "/sites/RentContractManagement",
  rentContractsLibrary: () =>
    process.env.SHAREPOINT_RENT_CONTRACTS_LIBRARY ?? "Rent Contracts",
  rentTrackingList: () =>
    process.env.SHAREPOINT_RENT_TRACKING_LIST ?? "Rent Tracking",
  signedContractsLibrary: () =>
    process.env.SHAREPOINT_SIGNED_CONTRACTS_LIBRARY ?? "Signed Contracts",
};
