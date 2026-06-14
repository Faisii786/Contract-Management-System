export interface DemoContract {
  id: string;
  name: string;
  signatureStatus: string | null;
  agreementId: string | null;
  signerEmails: string | null;
  documentType: string | null;
  sentDate: string | null;
  signingMode: string | null;
  createdDateTime: string | null;
  lastModifiedDateTime: string | null;
}

export interface DemoTrackingRow {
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

export interface DemoSignedContract {
  id: string;
  name: string;
  lastModifiedDateTime: string | null;
}

export const demoContracts: DemoContract[] = [
  {
    id: "demo-1",
    name: "Rent_Agreement_Ahmed_Khan_2025.pdf",
    signatureStatus: "Pending",
    agreementId: "AGR-2025-0041",
    signerEmails: "ahmed.khan@example.com, landlord@irc.com",
    documentType: "Rent Contract",
    sentDate: "2025-06-12T09:30:00Z",
    signingMode: "Sequential",
    createdDateTime: "2025-06-12T09:15:00Z",
    lastModifiedDateTime: "2025-06-12T09:30:00Z",
  },
  {
    id: "demo-2",
    name: "Rent_Contract_Sara_Malik_June.pdf",
    signatureStatus: "In Progress",
    agreementId: "AGR-2025-0038",
    signerEmails: "sara.malik@example.com, finance@irc.com",
    documentType: "Rent Contract",
    sentDate: "2025-06-10T14:00:00Z",
    signingMode: "Parallel",
    createdDateTime: "2025-06-10T13:45:00Z",
    lastModifiedDateTime: "2025-06-11T08:20:00Z",
  },
  {
    id: "demo-3",
    name: "IRC_Rent_Agreement_Omar_Hassan.pdf",
    signatureStatus: "Uploaded",
    agreementId: null,
    signerEmails: "omar.hassan@example.com",
    documentType: "Rent Contract",
    sentDate: null,
    signingMode: "Sequential",
    createdDateTime: "2025-06-14T07:00:00Z",
    lastModifiedDateTime: "2025-06-14T07:00:00Z",
  },
  {
    id: "demo-4",
    name: "Rent_Lease_Fatima_Ali_2025.pdf",
    signatureStatus: "Signed",
    agreementId: "AGR-2025-0035",
    signerEmails: "fatima.ali@example.com, legal@irc.com",
    documentType: "Rent Contract",
    sentDate: "2025-06-05T11:00:00Z",
    signingMode: "Sequential",
    createdDateTime: "2025-06-05T10:30:00Z",
    lastModifiedDateTime: "2025-06-08T16:45:00Z",
  },
  {
    id: "demo-5",
    name: "Rent_Contract_Yusuf_Rahman.pdf",
    signatureStatus: "Pending",
    agreementId: "AGR-2025-0042",
    signerEmails: "yusuf.rahman@example.com, hr@irc.com",
    documentType: "Rent Contract",
    sentDate: "2025-06-13T16:00:00Z",
    signingMode: "Parallel",
    createdDateTime: "2025-06-13T15:40:00Z",
    lastModifiedDateTime: "2025-06-13T16:00:00Z",
  },
];

export const demoTracking: DemoTrackingRow[] = [
  {
    id: "track-1",
    contractFileName: "Rent_Agreement_Ahmed_Khan_2025.pdf",
    agreementId: "AGR-2025-0041",
    signerEmail: "ahmed.khan@example.com",
    signingOrder: 1,
    signingMode: "Sequential",
    signerStatus: "Pending",
    lastChecked: "2025-06-14T08:00:00Z",
    remarks: "Awaiting tenant signature",
  },
  {
    id: "track-2",
    contractFileName: "Rent_Agreement_Ahmed_Khan_2025.pdf",
    agreementId: "AGR-2025-0041",
    signerEmail: "landlord@irc.com",
    signingOrder: 2,
    signingMode: "Sequential",
    signerStatus: "Waiting",
    lastChecked: "2025-06-14T08:00:00Z",
    remarks: "Will receive after first signer",
  },
  {
    id: "track-3",
    contractFileName: "Rent_Contract_Sara_Malik_June.pdf",
    agreementId: "AGR-2025-0038",
    signerEmail: "sara.malik@example.com",
    signingOrder: 1,
    signingMode: "Parallel",
    signerStatus: "Signed",
    lastChecked: "2025-06-11T08:20:00Z",
    remarks: "Completed",
  },
  {
    id: "track-4",
    contractFileName: "Rent_Contract_Sara_Malik_June.pdf",
    agreementId: "AGR-2025-0038",
    signerEmail: "finance@irc.com",
    signingOrder: 1,
    signingMode: "Parallel",
    signerStatus: "In Progress",
    lastChecked: "2025-06-14T07:30:00Z",
    remarks: "Reminder sent",
  },
  {
    id: "track-5",
    contractFileName: "IRC_Rent_Agreement_Omar_Hassan.pdf",
    agreementId: null,
    signerEmail: "omar.hassan@example.com",
    signingOrder: 1,
    signingMode: "Sequential",
    signerStatus: "Uploaded",
    lastChecked: "2025-06-14T07:00:00Z",
    remarks: "Not sent for signing yet",
  },
  {
    id: "track-6",
    contractFileName: "Rent_Lease_Fatima_Ali_2025.pdf",
    agreementId: "AGR-2025-0035",
    signerEmail: "fatima.ali@example.com",
    signingOrder: 1,
    signingMode: "Sequential",
    signerStatus: "Signed",
    lastChecked: "2025-06-07T12:00:00Z",
    remarks: "Signed on time",
  },
  {
    id: "track-7",
    contractFileName: "Rent_Lease_Fatima_Ali_2025.pdf",
    agreementId: "AGR-2025-0035",
    signerEmail: "legal@irc.com",
    signingOrder: 2,
    signingMode: "Sequential",
    signerStatus: "Signed",
    lastChecked: "2025-06-08T16:45:00Z",
    remarks: "Final approval complete",
  },
];

export const demoSignedContracts: DemoSignedContract[] = [
  {
    id: "signed-1",
    name: "Signed_Rent_Lease_Fatima_Ali_2025.pdf",
    lastModifiedDateTime: "2025-06-08T16:45:00Z",
  },
  {
    id: "signed-2",
    name: "Signed_Rent_Agreement_John_Doe_2025.pdf",
    lastModifiedDateTime: "2025-06-01T10:15:00Z",
  },
  {
    id: "signed-3",
    name: "Signed_IRC_Rent_Contract_March_2025.pdf",
    lastModifiedDateTime: "2025-05-28T14:30:00Z",
  },
];

export function demoDelay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
