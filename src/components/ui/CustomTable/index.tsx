"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { DataTablePagination } from "./data-table-pagination";
import { DataTableToolbar } from "./data-table-toolbar";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  onRowClick?: (data: TData) => void;
  pageCount?: number;
  onPaginationChange?: (pageIndex: number, pageSize: number) => Promise<void>;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  onRowClick,
  pageCount,
  onPaginationChange,
}: DataTableProps<TData, TValue>) {
  const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [{ pageIndex, pageSize }, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const handlePaginationChange = React.useCallback(
    async (newPageIndex: number, newPageSize: number) => {
      setPagination({ pageIndex: newPageIndex, pageSize: newPageSize });
      await onPaginationChange?.(newPageIndex, newPageSize);
    },
    [onPaginationChange]
  );

  const isManualPagination = Boolean(pageCount && onPaginationChange);

  const table = useReactTable({
    data,
    columns,
    pageCount: isManualPagination
      ? pageCount
      : Math.ceil(data.length / pageSize),
    state: {
      sorting,
      rowSelection,
      pagination: {
        pageIndex,
        pageSize,
      },
    },
    manualPagination: isManualPagination,
    onPaginationChange: isManualPagination
      ? (updater) => {
          if (typeof updater === "function") {
            const newState = updater({
              pageIndex,
              pageSize,
            });
            handlePaginationChange(newState.pageIndex, newState.pageSize);
          } else {
            handlePaginationChange(updater.pageIndex, updater.pageSize);
          }
        }
      : setPagination,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    enableGlobalFilter: true,
    globalFilterFn: (row, columnId, filterValue) => {
      const safeValue: string = (() => {
        const value = row.getValue(columnId) as any;
        if (typeof value === "number") {
          return String(value);
        }
        if (Array.isArray(value)) {
          return (value as string[]).join(" - ");
        }

        return value;
      })();

      return safeValue?.toLowerCase().includes(filterValue.toLowerCase());
    },
  });

  const rows = table.getRowModel().rows;

  return (
    <div className="space-y-4">
      <DataTableToolbar table={table} />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} colSpan={header.colSpan}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows?.length ? (
              rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  onClick={() => onRowClick?.(row.original)}
                  className="cursor-pointer"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Sem resultados
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination table={table} />
    </div>
  );
}
