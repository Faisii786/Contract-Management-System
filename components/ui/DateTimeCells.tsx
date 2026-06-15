import { formatDateTimeLine } from "@/lib/format";
import { TableCell } from "@/components/ui/DataTable";

export function DateTimeCell({ value }: { value: string | null }) {
  return (
    <TableCell className="whitespace-nowrap">{formatDateTimeLine(value)}</TableCell>
  );
}
