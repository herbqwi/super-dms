import { useMemo, useState } from 'react';

import { superAdmin } from '@/api/super-admin';
import { useTranslation } from 'react-i18next';

const ROWS_PER_PAGE_OPTIONS = [5, 8, 10, 15];

export interface UserRow {
  id: string;
  name: string;
  email: string;
  clinicsCount: number;
  isSuperAdmin: boolean;
  createdAt: string;
}

export type AllCustomersTableHook = ReturnType<typeof useAllCustomersTable>;

export function useAllCustomersTable() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(1);

  const usersQuery = superAdmin.useGetUsers({
    page,
    limit: rowsPerPage,
    search: searchTerm.trim() || undefined
  });

  const users = useMemo<UserRow[]>(() => {
    if (!usersQuery.data?.data) return [];
    return usersQuery.data.data.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      clinicsCount: user.clinicsCount,
      isSuperAdmin: user.isSuperAdmin,
      createdAt: user.createdAt
    }));
  }, [usersQuery.data]);

  const totalPages = usersQuery.data?.pagination.totalPages ?? 1;
  const totalCount = usersQuery.data?.pagination.total ?? 0;
  const hasResults = totalCount > 0;
  const startEntry = hasResults ? (page - 1) * rowsPerPage + 1 : 0;
  const endEntry = hasResults
    ? Math.min(page * rowsPerPage, totalCount)
    : 0;
  const filtersAreActive = searchTerm.trim().length > 0;

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleRowsPerPageChange = (value: number) => {
    setRowsPerPage(value);
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setPage(1);
  };

  const goToPreviousPage = () => {
    setPage((current) => Math.max(1, current - 1));
  };

  const goToNextPage = () => {
    setPage((current) => Math.min(totalPages, current + 1));
  };

  return {
    users,
    searchTerm,
    rowsPerPage,
    rowsPerPageOptions: ROWS_PER_PAGE_OPTIONS,
    filtersAreActive,
    handleSearchChange,
    handleRowsPerPageChange,
    handleResetFilters,
    hasResults,
    page,
    totalPages,
    goToPreviousPage,
    goToNextPage,
    startEntry,
    endEntry,
    filteredCount: totalCount,
    isLoading: usersQuery.isLoading,
    t
  };
}
