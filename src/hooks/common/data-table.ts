import { useEffect, useMemo, useState } from "react";

import type { ColumnDef, SortingState } from "@tanstack/react-table";
import {
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import type { DataTableTabsConfig } from "@/@types/common/data-table";

export interface DataTableHook<TData> {
  table: ReturnType<typeof useReactTable<TData>>;
  totalRows: number;
  currentPage: number;
  pageCount: number;
  pageSize: number;
  canGoPrevious: boolean;
  canGoNext: boolean;
  tabFilter: string;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  handleTabChange: (value: string) => void;
  goToPage: (page: number) => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  setPageSize: (size: number) => void;
}

interface UseDataTableOptions<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  tabs?: DataTableTabsConfig<TData>;
  pageSize?: number;
  initialTabFilter?: string;
  onVisibleRowsChange?: (rows: TData[]) => void;
  customFilterFn?: (item: TData, filterValue: string) => boolean;
  searchFields?: (keyof TData)[];
  initialSorting?: SortingState;
  onSortingChange?: (sorting: SortingState) => void;
}

export function useDataTable<TData, TValue>(
  options: UseDataTableOptions<TData, TValue>,
): DataTableHook<TData> {
  const [tabFilter, setTabFilter] = useState(options.initialTabFilter ?? "all");
  const [searchQuery, setSearchQuery] = useState("");
  const [pageSize, setPageSize] = useState(options.pageSize ?? 10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sorting, setSorting] = useState<SortingState>(
    options.initialSorting ?? [],
  );

  const filteredByTab = useMemo(() => {
    if (!options.tabs) return options.data;
    if (tabFilter === "all") return options.data;
    const tab = options.tabs.tabs.find((entry) => entry.value === tabFilter);
    if (!tab?.filter) return options.data;
    return options.data.filter(tab.filter);
  }, [options.data, options.tabs, tabFilter]);

  const filteredData = useMemo(() => {
    if (!searchQuery) return filteredByTab;
    const query = searchQuery.toLowerCase();
    if (options.customFilterFn) {
      return filteredByTab.filter((item) =>
        options.customFilterFn?.(item, query),
      );
    }
    if (!options.searchFields || options.searchFields.length === 0) {
      return filteredByTab;
    }
    return filteredByTab.filter((item) =>
      options.searchFields?.some((field) => {
        const value = item[field];
        if (value === null || value === undefined) return false;
        return String(value).toLowerCase().includes(query);
      }),
    );
  }, [
    filteredByTab,
    searchQuery,
    options.customFilterFn,
    options.searchFields,
  ]);

  const pageCount = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const currentPageSafe = Math.min(currentPage, pageCount);

  const paginatedData = useMemo(() => {
    const start = (currentPageSafe - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPageSafe, pageSize]);

  useEffect(() => {
    options.onVisibleRowsChange?.(paginatedData);
  }, [paginatedData, options]);

  const handleSortingChange = (
    updaterOrValue: SortingState | ((old: SortingState) => SortingState),
  ) => {
    const next =
      typeof updaterOrValue === "function"
        ? updaterOrValue(sorting)
        : updaterOrValue;
    setSorting(next);
    options.onSortingChange?.(next);
  };

  const table = useReactTable({
    data: paginatedData,
    columns: options.columns,
    state: {
      sorting,
    },
    onSortingChange: handleSortingChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const handleTabChange = (value: string) => {
    setTabFilter(value);
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, pageCount)));
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, pageCount));
  };

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return {
    table,
    totalRows: filteredData.length,
    currentPage: currentPageSafe,
    pageCount,
    pageSize,
    canGoPrevious: currentPageSafe > 1,
    canGoNext: currentPageSafe < pageCount,
    tabFilter,
    searchQuery,
    setSearchQuery,
    handleTabChange,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    setPageSize,
  };
}
