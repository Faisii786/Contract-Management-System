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
import { demoDelay, demoTracking, type DemoTrackingRow } from "@/lib/demo-data";
import { matchesSearch } from "@/lib/filter-utils";
import { formatDate, formatSigningMode } from "@/lib/format";

const STATUS_OPTIONS = [
  { value: "all", label: "All statuses" },
  { value: "uploaded", label: "Uploaded" },
  { value: "pending", label: "Pending" },
  { value: "waiting", label: "Waiting" },
  { value: "in progress", label: "In Progress" },
  { value: "signed", label: "Signed" },
];

export default function TrackingPage() {
  const [rows, setRows] = useState<DemoTrackingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    async function loadTracking() {
      if (DEMO_MODE) {
        await demoDelay(DEMO_LOAD_DELAY_MS);
        setRows(demoTracking);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/tracking");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error ?? "Failed to load tracking data.");
        }
        setRows(data.tracking ?? []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load tracking data.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadTracking();
  }, []);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesQuery = matchesSearch(
        search,
        row.contractFileName,
        row.agreementId,
        row.signerEmail,
        row.signerStatus,
        row.remarks,
      );

      const status = row.signerStatus?.toLowerCase() ?? "";
      const matchesStatus =
        statusFilter === "all" || status.includes(statusFilter);

      return matchesQuery && matchesStatus;
    });
  }, [rows, search, statusFilter]);

  return (
    <DashboardLayout
      title="Tracking"
      description="See who needs to sign each contract and where things stand."
    >
      {loading ? <LoadingState label="Loading tracking data..." /> : null}
      {error ? <Alert type="error" message={error} /> : null}
      {!loading && !error && rows.length === 0 ? (
        <EmptyState message="No signing activity yet." />
      ) : null}
      {!loading && !error && rows.length > 0 ? (
        <>
          <ListToolbar
            search={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search by file name, email, or reference..."
            filters={[
              {
                label: "Status",
                value: statusFilter,
                onChange: setStatusFilter,
                options: STATUS_OPTIONS,
              },
            ]}
          />

          {filteredRows.length === 0 ? (
            <EmptyState message="No records match your search or filters." />
          ) : (
            <DataTable label="Signing Progress" count={filteredRows.length}>
              <Table>
                <TableHead>
                  <tr>
                    <TableHeaderCell>Contract File</TableHeaderCell>
                    <TableHeaderCell>Reference No.</TableHeaderCell>
                    <TableHeaderCell>Signer Email</TableHeaderCell>
                    <TableHeaderCell>Order</TableHeaderCell>
                    <TableHeaderCell>Sign Order</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                    <TableHeaderCell>Last Updated</TableHeaderCell>
                    <TableHeaderCell>Remarks</TableHeaderCell>
                  </tr>
                </TableHead>
                <TableBody>
                  {filteredRows.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-semibold text-[var(--foreground)]">
                        {row.contractFileName ?? "—"}
                      </TableCell>
                      <TableCell>{row.agreementId ?? "—"}</TableCell>
                      <TableCell>{row.signerEmail ?? "—"}</TableCell>
                      <TableCell>{row.signingOrder ?? "—"}</TableCell>
                      <TableCell>
                        {formatSigningMode(row.signingMode)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={row.signerStatus} />
                      </TableCell>
                      <TableCell>{formatDate(row.lastChecked)}</TableCell>
                      <TableCell className="max-w-[200px] truncate">
                        {row.remarks ?? "—"}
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
