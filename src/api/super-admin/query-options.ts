import { queryOptions } from '@tanstack/react-query';

import { STALE_TIME, GC_TIME } from '@/api/common/constants';

import { superAdminKeys } from './keys';
import {
  getClinicsFn,
  getPaymentsFn,
  getSuperAdminStatsFn,
  getUserChartFn,
  getUsersFn,
} from './requests';
import type {
  ClinicsListParams,
  PaymentsListParams,
  UserChartPeriod,
  UsersListParams,
} from './types';

export const superAdminStatsQueryOptions = () =>
  queryOptions({
    queryKey: superAdminKeys.stats(),
    queryFn: () => getSuperAdminStatsFn(),
    staleTime: STALE_TIME.DEFAULT,
    gcTime: GC_TIME.DEFAULT
  });

export const userChartQueryOptions = (period: UserChartPeriod = 'weekly') =>
  queryOptions({
    queryKey: superAdminKeys.userChart(period),
    queryFn: () => getUserChartFn(period),
    staleTime: STALE_TIME.DEFAULT,
    gcTime: GC_TIME.DEFAULT
  });

export const usersListQueryOptions = (params?: UsersListParams) =>
  queryOptions({
    queryKey: superAdminKeys.usersList(params),
    queryFn: () => getUsersFn(params),
    staleTime: STALE_TIME.DEFAULT,
    gcTime: GC_TIME.DEFAULT
  });

export const clinicsListQueryOptions = (params?: ClinicsListParams) =>
  queryOptions({
    queryKey: superAdminKeys.clinicsList(params),
    queryFn: () => getClinicsFn(params),
    staleTime: STALE_TIME.DEFAULT,
    gcTime: GC_TIME.DEFAULT
  });

export const paymentsListQueryOptions = (params?: PaymentsListParams) =>
  queryOptions({
    queryKey: superAdminKeys.paymentsList(params),
    queryFn: () => getPaymentsFn(params),
    staleTime: STALE_TIME.DEFAULT,
    gcTime: GC_TIME.DEFAULT
  });
