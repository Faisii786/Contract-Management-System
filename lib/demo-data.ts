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
    name: "TEST-001.pdf",
    signatureStatus: "Completed",
    agreementId: "CBJCHBCAABAAbSlvtB5LsXn3mB10b3a",
    signerEmails:
      "a.eltayeb@irc.sa, y.eluru@irc.sa, m.allam@irc.sa, f.aslam@irc.sa",
    documentType: "Rent Contract",
    sentDate: "2025-06-14T08:43:00Z",
    signingMode: "Parallel",
    createdDateTime: "2025-06-14T08:40:00Z",
    lastModifiedDateTime: "2025-06-14T08:48:00Z",
  },
  {
    id: "demo-2",
    name: "NDA_External_Partner_Q2.pdf",
    signatureStatus: "Sent",
    agreementId: "CBJCHBCAABAAbSlNDA2025Q2",
    signerEmails: "partner@example.com, legal@irc.com",
    documentType: "NDA",
    sentDate: "2025-06-13T14:00:00Z",
    signingMode: "Sequential",
    createdDateTime: "2025-06-13T13:45:00Z",
    lastModifiedDateTime: "2025-06-13T14:00:00Z",
  },
  {
    id: "demo-3",
    name: "Rent_Contract_Omar_Hassan.pdf",
    signatureStatus: "Draft",
    agreementId: null,
    signerEmails: "omar.hassan@example.com, hr@irc.com",
    documentType: "Rent Contract",
    sentDate: null,
    signingMode: "Sequential",
    createdDateTime: "2025-06-14T07:00:00Z",
    lastModifiedDateTime: "2025-06-14T07:00:00Z",
  },
  {
    id: "demo-4",
    name: "Lease_Renewal_Sara_Malik.pdf",
    signatureStatus: "Ready for Signature",
    agreementId: "CBJCHBCAABAAbSlRenew038",
    signerEmails: "sara.malik@example.com, finance@irc.com",
    documentType: "Renewal",
    sentDate: "2025-06-12T11:00:00Z",
    signingMode: "Parallel",
    createdDateTime: "2025-06-12T10:30:00Z",
    lastModifiedDateTime: "2025-06-12T11:00:00Z",
  },
  {
    id: "demo-5",
    name: "Approval_Request_Q3_Budget.pdf",
    signatureStatus: "Rejected",
    agreementId: "CBJCHBCAABAAbSlAppr042",
    signerEmails: "finance@irc.com, cfo@irc.com",
    documentType: "Approval",
    sentDate: "2025-06-10T09:00:00Z",
    signingMode: "Sequential",
    createdDateTime: "2025-06-10T08:40:00Z",
    lastModifiedDateTime: "2025-06-11T16:00:00Z",
  },
];

export const demoTracking: DemoTrackingRow[] = [
  {
    id: "track-1",
    contractFileName: "TEST-001.pdf",
    agreementId: "CBJCHBCAABAAbSlvtB5LsXn3mB10b3a",
    signerEmail: "a.eltayeb@irc.sa",
    signingOrder: 1,
    signingMode: "Parallel",
    signerStatus: "Completed",
    lastChecked: "2025-06-14T08:48:00Z",
    remarks: "Signed",
  },
  {
    id: "track-2",
    contractFileName: "TEST-001.pdf",
    agreementId: "CBJCHBCAABAAbSlvtB5LsXn3mB10b3a",
    signerEmail: "y.eluru@irc.sa",
    signingOrder: 1,
    signingMode: "Parallel",
    signerStatus: "Completed",
    lastChecked: "2025-06-14T08:47:00Z",
    remarks: "Signed",
  },
  {
    id: "track-3",
    contractFileName: "NDA_External_Partner_Q2.pdf",
    agreementId: "CBJCHBCAABAAbSlNDA2025Q2",
    signerEmail: "partner@example.com",
    signingOrder: 1,
    signingMode: "Sequential",
    signerStatus: "Ready for Signature",
    lastChecked: "2025-06-14T08:00:00Z",
    remarks: "Awaiting partner signature",
  },
  {
    id: "track-4",
    contractFileName: "NDA_External_Partner_Q2.pdf",
    agreementId: "CBJCHBCAABAAbSlNDA2025Q2",
    signerEmail: "legal@irc.com",
    signingOrder: 2,
    signingMode: "Sequential",
    signerStatus: "Waiting",
    lastChecked: "2025-06-14T08:00:00Z",
    remarks: "Will receive after first signer",
  },
  {
    id: "track-5",
    contractFileName: "Rent_Contract_Omar_Hassan.pdf",
    agreementId: null,
    signerEmail: "omar.hassan@example.com",
    signingOrder: 1,
    signingMode: "Sequential",
    signerStatus: "Draft",
    lastChecked: "2025-06-14T07:00:00Z",
    remarks: "Not sent for signing yet",
  },
  {
    id: "track-6",
    contractFileName: "Lease_Renewal_Sara_Malik.pdf",
    agreementId: "CBJCHBCAABAAbSlRenew038",
    signerEmail: "sara.malik@example.com",
    signingOrder: 1,
    signingMode: "Parallel",
    signerStatus: "Sent",
    lastChecked: "2025-06-13T16:00:00Z",
    remarks: "Reminder sent",
  },
  {
    id: "track-7",
    contractFileName: "Approval_Request_Q3_Budget.pdf",
    agreementId: "CBJCHBCAABAAbSlAppr042",
    signerEmail: "cfo@irc.com",
    signingOrder: 2,
    signingMode: "Sequential",
    signerStatus: "Rejected",
    lastChecked: "2025-06-11T16:00:00Z",
    remarks: "Declined by CFO",
  },
];

export const demoSignedContracts: DemoSignedContract[] = [
  {
    id: "signed-1",
    name: "Signed_TEST-001.pdf",
    lastModifiedDateTime: "2025-06-14T08:48:00Z",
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
