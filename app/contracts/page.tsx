"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Alert, EmptyState, LoadingState } from "@/components/UiStates";
import { StatusBadge } from "@/components/ui/Badge";
import {
  DataTable,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/ui/DataTable";
import { ListToolbar } from "@/components/ui/ListToolbar";
import { DEMO_MODE, DEMO_LOAD_DELAY_MS } from "@/lib/demo-config";
import { demoContracts, demoDelay, type DemoContract } from "@/lib/demo-data";
import { matchesSearch } from "@/lib/filter-utils";
import { formatDate, formatSigningMode } from "@/lib/format";

const STATUS_OPTIONS = [
  { value: "all", label: "All statuses" },
  { value: "uploaded", label: "Uploaded" },
  { value: "pending", label: "Pending" },
  { value: "in progress", label: "In Progress" },
  { value: "signed", label: "Signed" },
];

const SIGN_ORDER_OPTIONS = [
  { value: "all", label: "All sign orders" },
  { value: "sequential", label: "One at a time" },
  { value: "parallel", label: "All at once" },
];

export default function ContractsPage() {
  const [contracts, setContracts] = useState<DemoContract[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [signOrderFilter, setSignOrderFilter] = useState("all");

  useEffect(() => {
    async function loadContracts() {
      if (DEMO_MODE) {
        await demoDelay(DEMO_LOAD_DELAY_MS);
        setContracts(demoContracts);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/contracts");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error ?? "Failed to load contracts.");
        }
        setContracts(data.contracts ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load contracts.");
      } finally {
        setLoading(false);
      }
    }

    loadContracts();
  }, []);

  const filteredContracts = useMemo(() => {
    return contracts.filter((contract) => {
      const matchesQuery = matchesSearch(
        search,
        contract.name,
        contract.agreementId,
        contract.signerEmails,
        contract.documentType,
        contract.signatureStatus,
      );

      const status = contract.signatureStatus?.toLowerCase() ?? "";
      const matchesStatus =
        statusFilter === "all" || status.includes(statusFilter);

      const mode = contract.signingMode?.toLowerCase() ?? "";
      const matchesSignOrder =
        signOrderFilter === "all" || mode === signOrderFilter;

      return matchesQuery && matchesStatus && matchesSignOrder;
    });
  }, [contracts, search, statusFilter, signOrderFilter]);

  return (
    <DashboardLayout
      title="Contracts"
      description="View all uploaded contracts and check their signing status."
    >
      {loading ? <LoadingState label="Loading contracts..." /> : null}
      {error ? <Alert type="error" message={error} /> : null}
      {!loading && !error && contracts.length === 0 ? (
        <EmptyState message="No contracts uploaded yet. Upload your first contract to get started." />
      ) : null}
      {!loading && !error && contracts.length > 0 ? (
        <>
          <ListToolbar
            search={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search by file name, reference, or email..."
            filters={[
              {
                label: "Status",
                value: statusFilter,
                onChange: setStatusFilter,
                options: STATUS_OPTIONS,
              },
              {
                label: "Sign Order",
                value: signOrderFilter,
                onChange: setSignOrderFilter,
                options: SIGN_ORDER_OPTIONS,
              },
            ]}
          />

          {filteredContracts.length === 0 ? (
            <EmptyState message="No contracts match your search or filters." />
          ) : (
            <DataTable
              label="Your Contracts"
              count={filteredContracts.length}
            >
              <Table>
                <TableHead>
                  <tr>
                    <TableHeaderCell>File Name</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                    <TableHeaderCell>Reference No.</TableHeaderCell>
                    <TableHeaderCell>Signer Emails</TableHeaderCell>
                    <TableHeaderCell>Document Type</TableHeaderCell>
                    <TableHeaderCell>Sent Date</TableHeaderCell>
                    <TableHeaderCell>Sign Order</TableHeaderCell>
                    <TableHeaderCell>Created</TableHeaderCell>
                    <TableHeaderCell>Modified</TableHeaderCell>
                  </tr>
                </TableHead>
                <TableBody>
                  {filteredContracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell className="font-semibold text-[var(--foreground)]">
                        {contract.name}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={contract.signatureStatus} />
                      </TableCell>
                      <TableCell>{contract.agreementId ?? "—"}</TableCell>
                      <TableCell className="max-w-[200px] truncate">
                        {contract.signerEmails ?? "—"}
                      </TableCell>
                      <TableCell>{contract.documentType ?? "—"}</TableCell>
                      <TableCell>{formatDate(contract.sentDate)}</TableCell>
                      <TableCell>
                        {formatSigningMode(contract.signingMode)}
                      </TableCell>
                      <TableCell>
                        {formatDate(contract.createdDateTime)}
                      </TableCell>
                      <TableCell>
                        {formatDate(contract.lastModifiedDateTime)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </DataTable>
          )}
        </>
      ) : null}
    </DashboardLayout>
  );
}
