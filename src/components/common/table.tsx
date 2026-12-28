import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TableHead({ columns }: { columns: string[] }) {
  return (
    <thead className="bg-muted/50">
      <tr>
        {columns.map((column) => (
          <th
            key={column}
            className="text-muted-foreground px-6 py-4 text-left text-xs font-medium tracking-wider uppercase"
          >
            {column}
          </th>
        ))}
      </tr>
    </thead>
  );
}

type TablePaginationProps = {
  page: number;
  onPageChange: (page: number) => void;
  pageSize: number;
  total: number;
  noun: string;
};

export function TablePagination({
  page,
  onPageChange,
  pageSize,
  total,
  noun,
}: TablePaginationProps) {
  const totalPages = Math.ceil(total / pageSize);

  // step back when rows were removed and the current page no longer exists
  useEffect(() => {
    if (page > Math.max(1, totalPages)) onPageChange(Math.max(1, totalPages));
  }, [page, totalPages, onPageChange]);

  if (totalPages <= 1) return null;

  return (
    <div className="bg-card border-border rounded-b-lg border-t p-4">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-muted-foreground text-sm">
          Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, total)} of {total}{" "}
          {noun}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="h-8"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="ml-1 hidden sm:inline">Previous</span>
          </Button>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Button
                key={n}
                variant={page === n ? "default" : "outline"}
                size="sm"
                onClick={() => onPageChange(n)}
                className="h-8 w-8 p-0"
              >
                {n}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="h-8"
            aria-label="Next page"
          >
            <span className="mr-1 hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
