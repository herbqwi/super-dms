import { useMemo, useState, useCallback } from 'react';

import { superAdmin } from '@/api/super-admin';
import type { ClinicItem } from '@/api/super-admin/types';
import { useTranslation } from 'react-i18next';

export interface ClinicsHook {
  clinics: ClinicItem[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  totalCount: number;
  searchTerm: string;
  handleSearchChange: (value: string) => void;
  goToPreviousPage: () => void;
  goToNextPage: () => void;
  changeSubscriptionDialogOpen: boolean;
  selectedClinic: ClinicItem | null;
  selectedPlan: string;
  openChangeSubscriptionDialog: (clinic: ClinicItem) => void;
  closeChangeSubscriptionDialog: () => void;
  handlePlanChange: (plan: string) => void;
  handleChangeSubscription: () => void;
  isChangingSubscription: boolean;
  t: ReturnType<typeof useTranslation>['t'];
}

const SUBSCRIPTION_PLANS = ['free', 'starter', 'professional', 'enterprise'];

export { SUBSCRIPTION_PLANS };

export function useClinics(): ClinicsHook {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [changeSubscriptionDialogOpen, setChangeSubscriptionDialogOpen] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState<ClinicItem | null>(null);
  const [selectedPlan, setSelectedPlan] = useState('');

  const limit = 15;

  const clinicsQuery = superAdmin.useGetClinics({
    page,
    limit,
    search: searchTerm.trim() || undefined
  });

  const changeSubscriptionMutation = superAdmin.useChangeSubscription({
    onSuccess: () => {
      setChangeSubscriptionDialogOpen(false);
      setSelectedClinic(null);
      setSelectedPlan('');
    }
  });

  const clinics = useMemo<ClinicItem[]>(() => {
    return clinicsQuery.data?.data ?? [];
  }, [clinicsQuery.data]);

  const totalPages = clinicsQuery.data?.pagination.totalPages ?? 1;
  const totalCount = clinicsQuery.data?.pagination.total ?? 0;

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
    setPage(1);
  }, []);

  const goToPreviousPage = useCallback(() => {
    setPage((current) => Math.max(1, current - 1));
  }, []);

  const goToNextPage = useCallback(() => {
    setPage((current) => Math.min(totalPages, current + 1));
  }, [totalPages]);

  const openChangeSubscriptionDialog = useCallback((clinic: ClinicItem) => {
    setSelectedClinic(clinic);
    setSelectedPlan(clinic.subscriptionPlan ?? 'free');
    setChangeSubscriptionDialogOpen(true);
  }, []);

  const closeChangeSubscriptionDialog = useCallback(() => {
    setChangeSubscriptionDialogOpen(false);
    setSelectedClinic(null);
    setSelectedPlan('');
  }, []);

  const handlePlanChange = useCallback((plan: string) => {
    setSelectedPlan(plan);
  }, []);

  const handleChangeSubscription = useCallback(() => {
    if (selectedClinic && selectedPlan) {
      changeSubscriptionMutation.mutate({
        clinicId: selectedClinic.id,
        data: { plan: selectedPlan }
      });
    }
  }, [selectedClinic, selectedPlan, changeSubscriptionMutation]);

  return {
    clinics,
    isLoading: clinicsQuery.isLoading,
    page,
    totalPages,
    totalCount,
    searchTerm,
    handleSearchChange,
    goToPreviousPage,
    goToNextPage,
    changeSubscriptionDialogOpen,
    selectedClinic,
    selectedPlan,
    openChangeSubscriptionDialog,
    closeChangeSubscriptionDialog,
    handlePlanChange,
    handleChangeSubscription,
    isChangingSubscription: changeSubscriptionMutation.isPending,
    t
  };
}
