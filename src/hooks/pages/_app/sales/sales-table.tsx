import { useMemo, useState, useCallback } from 'react';

import { superAdmin } from '@/api/super-admin';
import type { PaymentItem } from '@/api/super-admin/types';
import { useTranslation } from 'react-i18next';

export interface SalesTableHook {
  payments: PaymentItem[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  totalCount: number;
  searchTerm: string;
  selectedClinicId: string;
  handleSearchChange: (value: string) => void;
  handleClinicFilterChange: (clinicId: string) => void;
  goToPreviousPage: () => void;
  goToNextPage: () => void;
  t: ReturnType<typeof useTranslation>['t'];
}

export function useSalesTable(): SalesTableHook {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClinicId, setSelectedClinicId] = useState('');

  const limit = 15;

  const paymentsQuery = superAdmin.useGetPayments({
    page,
    limit,
    search: searchTerm.trim() || undefined,
    clinicId: selectedClinicId || undefined
  });

  const payments = useMemo<PaymentItem[]>(() => {
    return paymentsQuery.data?.data ?? [];
  }, [paymentsQuery.data]);

  const totalPages = paymentsQuery.data?.pagination.totalPages ?? 1;
  const totalCount = paymentsQuery.data?.pagination.total ?? 0;

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
    setPage(1);
  }, []);

  const handleClinicFilterChange = useCallback((clinicId: string) => {
    setSelectedClinicId(clinicId);
    setPage(1);
  }, []);

  const goToPreviousPage = useCallback(() => {
    setPage((current) => Math.max(1, current - 1));
  }, []);

  const goToNextPage = useCallback(() => {
    setPage((current) => Math.min(totalPages, current + 1));
  }, [totalPages]);

  return {
    payments,
    isLoading: paymentsQuery.isLoading,
    page,
    totalPages,
    totalCount,
    searchTerm,
    selectedClinicId,
    handleSearchChange,
    handleClinicFilterChange,
    goToPreviousPage,
    goToNextPage,
    t
  };
}
