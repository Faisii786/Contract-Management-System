"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Alert, EmptyState } from "@/components/UiStates";
import { TableSkeleton } from "@/components/ui/Shimmer";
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
import { formatSigningMode } from "@/lib/format";
import { DateTimeCell } from "@/components/ui/DateTimeCells";
import {
  SIGNATURE_STATUS_FILTER_OPTIONS,
  SIGNING_MODE_FILTER_OPTIONS,
} from "@/lib/sharepoint-columns";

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
    <DashboardLayout title="All Contracts">
      {loading ? <TableSkeleton columns={9} filters={2} /> : null}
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
                options: SIGNATURE_STATUS_FILTER_OPTIONS,
              },
              {
                label: "Signing Mode",
                value: signOrderFilter,
                onChange: setSignOrderFilter,
                options: SIGNING_MODE_FILTER_OPTIONS,
              },
            ]}
          />

          {filteredContracts.length === 0 ? (
            <EmptyState message="No contracts match your search or filters." />
          ) : (
            <DataTable count={filteredContracts.length}>
              <Table className="[&_td]:whitespace-nowrap [&_th]:whitespace-nowrap">
                <TableHead>
                  <tr>
                    <TableHeaderCell>File Name</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                    <TableHeaderCell>Reference No.</TableHeaderCell>
                    <TableHeaderCell>Signer Emails</TableHeaderCell>
                    <TableHeaderCell>Document Type</TableHeaderCell>
                    <TableHeaderCell>Sent Date</TableHeaderCell>
                    <TableHeaderCell>Signing Mode</TableHeaderCell>
                    <TableHeaderCell>Created</TableHeaderCell>
                    <TableHeaderCell>Modified</TableHeaderCell>
                  </tr>
                </TableHead>
                <TableBody>
                  {filteredContracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell
                        className="max-w-[180px] truncate font-semibold text-[var(--foreground)]"
                        title={contract.name}
                      >
                        {contract.name}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <StatusBadge status={contract.signatureStatus} />
                      </TableCell>
                      <TableCell
                        className="max-w-[140px] truncate"
                        title={contract.agreementId ?? undefined}
                      >
                        {contract.agreementId ?? "—"}
                      </TableCell>
                      <TableCell
                        className="max-w-[200px] truncate"
                        title={contract.signerEmails ?? undefined}
                      >
                        {contract.signerEmails ?? "—"}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        {contract.documentType ?? "—"}
                      </TableCell>
                      <DateTimeCell value={contract.sentDate} />
                      <TableCell className="whitespace-nowrap">
                        {formatSigningMode(contract.signingMode)}
                      </TableCell>
                      <DateTimeCell value={contract.createdDateTime} />
                      <DateTimeCell value={contract.lastModifiedDateTime} />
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
