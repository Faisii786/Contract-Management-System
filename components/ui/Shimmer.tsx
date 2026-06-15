import {
  DataTable,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/ui/DataTable";

export function Shimmer({ className = "" }: { className?: string }) {
  return (
    <div
      className={`shimmer rounded-md bg-[var(--card-elevated)] ${className}`}
      aria-hidden="true"
    />
  );
}

export function ListToolbarSkeleton({ filters = 2 }: { filters?: number }) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <div className="min-w-[220px] flex-1 space-y-1.5">
        <Shimmer className="h-3 w-12" />
        <Shimmer className="h-[34px] w-full" />
      </div>
      {Array.from({ length: filters }).map((_, index) => (
        <div key={index} className="min-w-[160px] space-y-1.5">
          <Shimmer className="h-3 w-16" />
          <Shimmer className="h-[34px] w-full" />
        </div>
      ))}
    </div>
  );
}

const cellWidths = ["w-[88%]", "w-[70%]", "w-[92%]", "w-[60%]", "w-[80%]", "w-[75%]", "w-[65%]", "w-[85%]", "w-[72%]"];

function SkeletonCell({ index }: { index: number }) {
  return (
    <TableCell>
      <Shimmer className={`h-3.5 ${cellWidths[index % cellWidths.length]}`} />
    </TableCell>
  );
}

export function TableSkeleton({
  columns,
  rows = 5,
  showToolbar = true,
  filters = 2,
}: {
  columns: number;
  rows?: number;
  showToolbar?: boolean;
  filters?: number;
}) {
  return (
    <>
      {showToolbar ? <ListToolbarSkeleton filters={filters} /> : null}
      <DataTable>
        <Table className="[&_td]:whitespace-nowrap [&_th]:whitespace-nowrap">
          <TableHead>
            <tr>
              {Array.from({ length: columns }).map((_, index) => (
                <TableHeaderCell key={index}>
                  <Shimmer className="h-3 w-20" />
                </TableHeaderCell>
              ))}
            </tr>
          </TableHead>
          <TableBody>
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <SkeletonCell key={colIndex} index={rowIndex + colIndex} />
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DataTable>
    </>
  );
}

export function FormSkeleton() {
  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 shadow-[var(--shadow-md)]">
      <div className="space-y-5">
        <div className="space-y-1.5">
          <Shimmer className="h-3 w-16" />
          <Shimmer className="h-28 w-full rounded-xl" />
        </div>
        <div className="space-y-1.5">
          <Shimmer className="h-3 w-24" />
          <div className="flex gap-2">
            <Shimmer className="h-[34px] flex-1" />
            <Shimmer className="h-[34px] w-16" />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Shimmer className="h-6 w-36 rounded-full" />
            <Shimmer className="h-6 w-28 rounded-full" />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Shimmer className="h-3 w-24" />
            <Shimmer className="h-[34px] w-full" />
          </div>
          <div className="space-y-1.5">
            <Shimmer className="h-3 w-24" />
            <Shimmer className="h-[34px] w-full" />
          </div>
        </div>
        <div className="flex justify-end border-t border-[var(--card-border)] pt-4">
          <Shimmer className="h-9 w-40 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ButtonShimmer({ className = "" }: { className?: string }) {
  return <Shimmer className={`h-4 w-20 rounded ${className}`} />;
}
