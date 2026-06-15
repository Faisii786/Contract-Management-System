"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Alert, EmptyState } from "@/components/UiStates";
import { ButtonShimmer, TableSkeleton } from "@/components/ui/Shimmer";
import { Button } from "@/components/ui/Button";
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
import {
  demoDelay,
  demoSignedContracts,
  type DemoSignedContract,
} from "@/lib/demo-data";
import { matchesSearch } from "@/lib/filter-utils";
import { DateTimeCell } from "@/components/ui/DateTimeCells";

export default function SignedContractsPage() {
  const [files, setFiles] = useState<DemoSignedContract[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadSignedContracts() {
      if (DEMO_MODE) {
        await demoDelay(DEMO_LOAD_DELAY_MS);
        setFiles(demoSignedContracts);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/signed-contracts");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error ?? "Failed to load signed contracts.");
        }
        setFiles(data.signedContracts ?? []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load signed contracts.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadSignedContracts();
  }, []);

  const filteredFiles = useMemo(() => {
    return files.filter((file) => matchesSearch(search, file.name));
  }, [files, search]);

  async function handleDownload(itemId: string) {
    setDownloadingId(itemId);
    setError(null);
    setInfo(null);

    if (DEMO_MODE) {
      await demoDelay(600);
      const file = files.find((f) => f.id === itemId);
      setInfo(
        `Download ready for "${file?.name ?? "this file"}" (preview only).`,
      );
      setDownloadingId(null);
      return;
    }

    try {
      const response = await fetch(
        `/api/signed-contracts?itemId=${encodeURIComponent(itemId)}`,
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Failed to get download link.");
      }

      const link = document.createElement("a");
      link.href = data.downloadUrl;
      link.download = data.fileName;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Download failed.");
    } finally {
      setDownloadingId(null);
    }
  }

  return (
    <DashboardLayout title="Completed Contracts">
      {loading ? <TableSkeleton columns={3} filters={0} /> : null}
      {error ? <Alert type="error" message={error} /> : null}
      {info ? <Alert type="success" message={info} /> : null}
      {!loading && !error && files.length === 0 ? (
        <EmptyState message="No completed contracts yet. They will appear here once everyone has signed." />
      ) : null}
      {!loading && !error && files.length > 0 ? (
        <>
          <ListToolbar
            search={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search by file name..."
          />

          {filteredFiles.length === 0 ? (
            <EmptyState message="No contracts match your search." />
          ) : (
            <DataTable label="Completed Contracts" count={filteredFiles.length}>
              <Table>
                <TableHead>
                  <tr>
                    <TableHeaderCell>Signed File Name</TableHeaderCell>
                    <TableHeaderCell>Modified</TableHeaderCell>
                    <TableHeaderCell>Action</TableHeaderCell>
                  </tr>
                </TableHead>
                <TableBody>
                  {filteredFiles.map((file) => (
                    <TableRow key={file.id}>
                      <TableCell className="font-semibold text-[var(--foreground)]">
                        {file.name}
                      </TableCell>
                      <DateTimeCell value={file.lastModifiedDateTime} />
                      <TableCell>
                        <Button
                          variant="primary"
                          className="min-w-[100px] !px-4 !py-2"
                          onClick={() => handleDownload(file.id)}
                          disabled={downloadingId === file.id}
                        >
                          {downloadingId === file.id ? (
                            <ButtonShimmer className="h-3.5 w-16 bg-white/25" />
                          ) : (
                            "Download"
                          )}
                        </Button>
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
