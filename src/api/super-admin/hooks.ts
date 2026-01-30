import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { superAdminKeys } from './keys';
import {
  changeSubscriptionFn,
  deleteUserFn,
  getClinicsFn,
  getPaymentsFn,
  getSuperAdminStatsFn,
  getUserChartFn,
  getUsersFn,
  toggleSuperAdminFn,
} from './requests';
import type {
  ChangeSubscriptionRequest,
  ChangeSubscriptionResponse,
  ClinicsListParams,
  ClinicsListResponse,
  MutationCallbacks,
  PaymentsListParams,
  PaymentsListResponse,
  SuperAdminQueryOptions,
  SuperAdminStatsResponse,
  ToggleSuperAdminResponse,
  UserChartPeriod,
  UserChartResponse,
  UsersListParams,
  UsersListResponse,
} from './types';

export const superAdmin = {
  useGetStats: (options?: SuperAdminQueryOptions<SuperAdminStatsResponse>) => {
    return useQuery({
      queryKey: superAdminKeys.stats(),
      queryFn: () => getSuperAdminStatsFn(),
      ...options
    });
  },

  useGetUserChart: (
    period: UserChartPeriod = 'weekly',
    options?: SuperAdminQueryOptions<UserChartResponse>
  ) => {
    return useQuery({
      queryKey: superAdminKeys.userChart(period),
      queryFn: () => getUserChartFn(period),
      ...options
    });
  },

  useGetUsers: (
    params?: UsersListParams,
    options?: SuperAdminQueryOptions<UsersListResponse>
  ) => {
    return useQuery({
      queryKey: superAdminKeys.usersList(params),
      queryFn: () => getUsersFn(params),
      ...options
    });
  },

  useDeleteUser: (
    options?: MutationCallbacks<void, string>
  ) => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: superAdminKeys.deleteUser,
      mutationFn: deleteUserFn,
      onSuccess: (data, variables, context) => {
        queryClient.invalidateQueries({ queryKey: superAdminKeys.users() });
        queryClient.invalidateQueries({ queryKey: superAdminKeys.stats() });
        options?.onSuccess?.(data, variables, context);
      },
      onError: options?.onError,
      onSettled: options?.onSettled
    });
  },

  useToggleSuperAdmin: (
    options?: MutationCallbacks<ToggleSuperAdminResponse, string>
  ) => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: superAdminKeys.toggleSuperAdmin,
      mutationFn: toggleSuperAdminFn,
      onSuccess: (data, variables, context) => {
        queryClient.invalidateQueries({ queryKey: superAdminKeys.users() });
        options?.onSuccess?.(data, variables, context);
      },
      onError: options?.onError,
      onSettled: options?.onSettled
    });
  },

  useGetClinics: (
    params?: ClinicsListParams,
    options?: SuperAdminQueryOptions<ClinicsListResponse>
  ) => {
    return useQuery({
      queryKey: superAdminKeys.clinicsList(params),
      queryFn: () => getClinicsFn(params),
      ...options
    });
  },

  useChangeSubscription: (
    options?: MutationCallbacks<
      ChangeSubscriptionResponse,
      { clinicId: string; data: ChangeSubscriptionRequest }
    >
  ) => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: superAdminKeys.changeSubscription,
      mutationFn: ({ clinicId, data }: { clinicId: string; data: ChangeSubscriptionRequest }) =>
        changeSubscriptionFn(clinicId, data),
      onSuccess: (data, variables, context) => {
        queryClient.invalidateQueries({ queryKey: superAdminKeys.clinics() });
        options?.onSuccess?.(data, variables, context);
      },
      onError: options?.onError,
      onSettled: options?.onSettled
    });
  },

  useGetPayments: (
    params?: PaymentsListParams,
    options?: SuperAdminQueryOptions<PaymentsListResponse>
  ) => {
    return useQuery({
      queryKey: superAdminKeys.paymentsList(params),
      queryFn: () => getPaymentsFn(params),
      ...options
    });
  }
};
