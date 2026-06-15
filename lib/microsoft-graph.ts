import { env } from "@/lib/env";
import {
  RENT_CONTRACTS_COLUMNS,
  RENT_TRACKING_COLUMNS,
  SIGNATURE_STATUS_ON_UPLOAD,
} from "@/lib/sharepoint-columns";

const GRAPH_BASE = "https://graph.microsoft.com/v1.0";

type GraphListItemFields = Record<string, unknown>;

interface GraphDriveItem {
  id: string;
  name: string;
  createdDateTime?: string;
  lastModifiedDateTime?: string;
  webUrl?: string;
  size?: number;
  folder?: Record<string, never>;
  file?: Record<string, never>;
  listItem?: {
    id: string;
    fields?: GraphListItemFields;
  };
  "@microsoft.graph.downloadUrl"?: string;
}

interface GraphListItem {
  id: string;
  fields?: GraphListItemFields;
}

interface GraphSite {
  id: string;
}

interface GraphDrive {
  id: string;
  name: string;
}

interface GraphList {
  id: string;
  name: string;
}

interface TokenCache {
  token: string;
  expiresAt: number;
}

let tokenCache: TokenCache | null = null;

async function graphFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = await getAccessToken();
  const response = await fetch(`${GRAPH_BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Microsoft Graph error (${response.status}): ${errorBody || response.statusText}`,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export async function getAccessToken(): Promise<string> {
  if (tokenCache && Date.now() < tokenCache.expiresAt - 60_000) {
    return tokenCache.token;
  }

  const tenantId = env.microsoftTenantId();
  const clientId = env.microsoftClientId();
  const clientSecret = env.microsoftClientSecret();

  const body = new URLSearchParams({
    grant_type: "client_credentials",
    client_id: clientId,
    client_secret: clientSecret,
    scope: "https://graph.microsoft.com/.default",
  });

  const response = await fetch(
    `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    },
  );

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Failed to acquire access token: ${errorBody}`);
  }

  const data = (await response.json()) as {
    access_token: string;
    expires_in: number;
  };

  tokenCache = {
    token: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };

  return data.access_token;
}

export async function getSiteId(): Promise<string> {
  const hostname = env.sharepointHostname();
  const sitePath = env.sharepointSitePath();
  const site = await graphFetch<GraphSite>(
    `/sites/${hostname}:${sitePath}`,
  );
  return site.id;
}

export async function getDriveIdByLibraryName(
  libraryName: string,
): Promise<string> {
  const siteId = await getSiteId();
  const drives = await graphFetch<{ value: GraphDrive[] }>(
    `/sites/${siteId}/drives`,
  );

  const drive = drives.value.find(
    (d) => d.name.toLowerCase() === libraryName.toLowerCase(),
  );

  if (!drive) {
    throw new Error(
      `Document library "${libraryName}" not found on SharePoint site.`,
    );
  }

  return drive.id;
}

export async function getListIdByName(listName: string): Promise<string> {
  const siteId = await getSiteId();
  const lists = await graphFetch<{ value: GraphList[] }>(
    `/sites/${siteId}/lists`,
  );

  const list = lists.value.find(
    (l) => l.name.toLowerCase() === listName.toLowerCase(),
  );

  if (!list) {
    throw new Error(`SharePoint list "${listName}" not found on site.`);
  }

  return list.id;
}

const SIMPLE_UPLOAD_LIMIT = 4 * 1024 * 1024;
const UPLOAD_CHUNK_SIZE = 3 * 1024 * 1024;

export async function uploadFileToLibrary(
  libraryName: string,
  fileName: string,
  fileBuffer: Buffer,
): Promise<GraphDriveItem> {
  const siteId = await getSiteId();
  const driveId = await getDriveIdByLibraryName(libraryName);
  const encodedPath = encodeURIComponent(fileName).replace(/%2F/g, "/");

  if (fileBuffer.length <= SIMPLE_UPLOAD_LIMIT) {
    return graphFetch<GraphDriveItem>(
      `/sites/${siteId}/drives/${driveId}/root:/${encodedPath}:/content`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/pdf" },
        body: new Uint8Array(fileBuffer),
      },
    );
  }

  const session = await graphFetch<{ uploadUrl: string }>(
    `/sites/${siteId}/drives/${driveId}/root:/${encodedPath}:/createUploadSession`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        item: {
          "@microsoft.graph.conflictBehavior": "replace",
          name: fileName,
        },
      }),
    },
  );

  let start = 0;
  let uploadedItem: GraphDriveItem | undefined;

  while (start < fileBuffer.length) {
    const end = Math.min(start + UPLOAD_CHUNK_SIZE, fileBuffer.length);
    const chunk = fileBuffer.subarray(start, end);
    const contentRange = `bytes ${start}-${end - 1}/${fileBuffer.length}`;
    const token = await getAccessToken();

    const response = await fetch(session.uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Length": String(chunk.length),
        "Content-Range": contentRange,
        Authorization: `Bearer ${token}`,
      },
      body: new Uint8Array(chunk),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(
        `Chunk upload failed (${response.status}): ${errorBody || response.statusText}`,
      );
    }

    if (response.status === 200 || response.status === 201) {
      uploadedItem = (await response.json()) as GraphDriveItem;
    }

    start = end;
  }

  if (!uploadedItem) {
    throw new Error("Upload session completed without returning file metadata.");
  }

  return uploadedItem;
}

export async function updateFileMetadata(
  libraryName: string,
  itemId: string,
  fields: GraphListItemFields,
): Promise<void> {
  const siteId = await getSiteId();
  const driveId = await getDriveIdByLibraryName(libraryName);

  const item = await graphFetch<GraphDriveItem>(
    `/sites/${siteId}/drives/${driveId}/items/${itemId}?$expand=listItem`,
  );

  const listItemId = item.listItem?.id;
  if (!listItemId) {
    throw new Error(
      `Could not resolve list item for drive item "${itemId}". Ensure the file is in a document library.`,
    );
  }

  const drive = await graphFetch<GraphDrive & { list?: { id: string } }>(
    `/sites/${siteId}/drives/${driveId}?$select=id&$expand=list($select=id)`,
  );

  const listId = drive.list?.id;
  if (!listId) {
    throw new Error(`Could not resolve list ID for library "${libraryName}".`);
  }

  await graphFetch(
    `/sites/${siteId}/lists/${listId}/items/${listItemId}/fields`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    },
  );
}

export interface RentContractFile {
  id: string;
  name: string;
  createdDateTime: string | null;
  lastModifiedDateTime: string | null;
  signatureStatus: string | null;
  agreementId: string | null;
  signerEmails: string | null;
  documentType: string | null;
  sentDate: string | null;
  signingMode: string | null;
}

export async function listLibraryFiles(
  libraryName: string,
): Promise<RentContractFile[]> {
  const siteId = await getSiteId();
  const driveId = await getDriveIdByLibraryName(libraryName);

  const response = await graphFetch<{ value: GraphDriveItem[] }>(
    `/sites/${siteId}/drives/${driveId}/root/children?$expand=listItem($expand=fields)&$select=id,name,createdDateTime,lastModifiedDateTime,listItem`,
  );

  return response.value
    .filter((item) => !item.folder && !item.name.startsWith("."))
    .map((item) => {
      const fields = item.listItem?.fields ?? {};
      return {
        id: item.id,
        name: item.name,
        createdDateTime: item.createdDateTime ?? null,
        lastModifiedDateTime: item.lastModifiedDateTime ?? null,
        signatureStatus:
          (fields[RENT_CONTRACTS_COLUMNS.signatureStatus] as string) ?? null,
        agreementId:
          (fields[RENT_CONTRACTS_COLUMNS.agreementId] as string) ?? null,
        signerEmails:
          (fields[RENT_CONTRACTS_COLUMNS.signerEmails] as string) ?? null,
        documentType:
          (fields[RENT_CONTRACTS_COLUMNS.documentType] as string) ?? null,
        sentDate: (fields[RENT_CONTRACTS_COLUMNS.sentDate] as string) ?? null,
        signingMode:
          (fields[RENT_CONTRACTS_COLUMNS.signingMode] as string) ?? null,
      };
    });
}

export interface TrackingItem {
  id: string;
  contractFileName: string | null;
  agreementId: string | null;
  signerEmail: string | null;
  signingOrder: string | number | null;
  signingMode: string | null;
  signerStatus: string | null;
  lastChecked: string | null;
  remarks: string | null;
}

export async function listSharePointListItems(
  listName: string,
): Promise<TrackingItem[]> {
  const siteId = await getSiteId();
  const listId = await getListIdByName(listName);

  const response = await graphFetch<{ value: GraphListItem[] }>(
    `/sites/${siteId}/lists/${listId}/items?$expand=fields&$top=500`,
  );

  return response.value.map((item) => {
    const fields = item.fields ?? {};
    return {
      id: item.id,
      contractFileName:
        (fields[RENT_TRACKING_COLUMNS.contractFileName] as string) ?? null,
      agreementId:
        (fields[RENT_TRACKING_COLUMNS.agreementId] as string) ?? null,
      signerEmail:
        (fields[RENT_TRACKING_COLUMNS.signerEmail] as string) ?? null,
      signingOrder:
        (fields[RENT_TRACKING_COLUMNS.signingOrder] as string | number) ?? null,
      signingMode:
        (fields[RENT_TRACKING_COLUMNS.signingMode] as string) ?? null,
      signerStatus:
        (fields[RENT_TRACKING_COLUMNS.signerStatus] as string) ?? null,
      lastChecked:
        (fields[RENT_TRACKING_COLUMNS.lastChecked] as string) ?? null,
      remarks: (fields[RENT_TRACKING_COLUMNS.remarks] as string) ?? null,
    };
  });
}

export interface SignedContractFile {
  id: string;
  name: string;
  lastModifiedDateTime: string | null;
}

export async function listSignedContractFiles(
  libraryName: string,
): Promise<SignedContractFile[]> {
  const siteId = await getSiteId();
  const driveId = await getDriveIdByLibraryName(libraryName);

  const response = await graphFetch<{ value: GraphDriveItem[] }>(
    `/sites/${siteId}/drives/${driveId}/root/children?$select=id,name,lastModifiedDateTime`,
  );

  return response.value
    .filter(
      (item) =>
        !item.folder && item.name.toLowerCase().endsWith(".pdf"),
    )
    .map((item) => ({
      id: item.id,
      name: item.name,
      lastModifiedDateTime: item.lastModifiedDateTime ?? null,
    }));
}

export async function getDownloadUrl(
  libraryName: string,
  itemId: string,
): Promise<{ downloadUrl: string; fileName: string }> {
  const siteId = await getSiteId();
  const driveId = await getDriveIdByLibraryName(libraryName);

  const item = await graphFetch<GraphDriveItem>(
    `/sites/${siteId}/drives/${driveId}/items/${itemId}?$select=id,name,@microsoft.graph.downloadUrl`,
  );

  const downloadUrl = item["@microsoft.graph.downloadUrl"];
  if (!downloadUrl) {
    throw new Error(`Download URL not available for item "${itemId}".`);
  }

  return { downloadUrl, fileName: item.name };
}

export function buildRentContractMetadata(fields: {
  signerEmails: string;
  documentType: string;
  signingMode: string;
}): GraphListItemFields {
  return {
    [RENT_CONTRACTS_COLUMNS.signerEmails]: fields.signerEmails,
    [RENT_CONTRACTS_COLUMNS.documentType]: fields.documentType,
    [RENT_CONTRACTS_COLUMNS.signingMode]: fields.signingMode,
    [RENT_CONTRACTS_COLUMNS.signatureStatus]: SIGNATURE_STATUS_ON_UPLOAD,
  };
}
