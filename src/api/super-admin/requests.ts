import { apiClient } from '@/api/openapi-instance';
import type {
  ChangeSubscriptionRequest,
  ChangeSubscriptionResponse,
  ClinicsListParams,
  ClinicsListResponse,
  PaymentsListParams,
  PaymentsListResponse,
  SuperAdminStatsResponse,
  ToggleSuperAdminResponse,
  UserChartPeriod,
  UserChartResponse,
  UsersListParams,
  UsersListResponse,
} from './types';

export async function getSuperAdminStatsFn(): Promise<SuperAdminStatsResponse> {
  const response = await apiClient.GET('/api/v1/super-admin/stats');

  if (response.data === undefined) {
    throw new Error('No data returned from get super admin stats');
  }

  return response.data as SuperAdminStatsResponse;
}

export async function getUserChartFn(period: UserChartPeriod = 'weekly'): Promise<UserChartResponse> {
  const response = await apiClient.GET('/api/v1/super-admin/user-chart', {
    params: { query: { period } }
  });

  if (response.data === undefined) {
    throw new Error('No data returned from get user chart');
  }

  return response.data as UserChartResponse;
}

export async function getUsersFn(params?: UsersListParams): Promise<UsersListResponse> {
  const response = await apiClient.GET('/api/v1/super-admin/users', {
    params: { query: params }
  });

  if (response.data === undefined) {
    throw new Error('No data returned from get users');
  }

  return response.data as UsersListResponse;
}

export async function deleteUserFn(userId: string): Promise<void> {
  await apiClient.DELETE('/api/v1/super-admin/users/{userId}', {
    params: { path: { userId } }
  });
}

export async function toggleSuperAdminFn(userId: string): Promise<ToggleSuperAdminResponse> {
  const response = await apiClient.PATCH('/api/v1/super-admin/users/{userId}/toggle-super', {
    params: { path: { userId } }
  });

  if (response.data === undefined) {
    throw new Error('No data returned from toggle super admin');
  }

  return response.data as ToggleSuperAdminResponse;
}

export async function getClinicsFn(params?: ClinicsListParams): Promise<ClinicsListResponse> {
  const response = await apiClient.GET('/api/v1/super-admin/clinics', {
    params: { query: params }
  });

  if (response.data === undefined) {
    throw new Error('No data returned from get clinics');
  }

  return response.data as ClinicsListResponse;
}

export async function changeSubscriptionFn(
  clinicId: string,
  data: ChangeSubscriptionRequest
): Promise<ChangeSubscriptionResponse> {
  const response = await apiClient.PATCH('/api/v1/super-admin/clinics/{clinicId}/subscription', {
    params: { path: { clinicId } },
    body: data
  });

  if (response.data === undefined) {
    throw new Error('No data returned from change subscription');
  }

  return response.data as ChangeSubscriptionResponse;
}

export async function getPaymentsFn(params?: PaymentsListParams): Promise<PaymentsListResponse> {
  const response = await apiClient.GET('/api/v1/super-admin/payments', {
    params: { query: params }
  });

  if (response.data === undefined) {
    throw new Error('No data returned from get payments');
  }

  return response.data as PaymentsListResponse;
}
