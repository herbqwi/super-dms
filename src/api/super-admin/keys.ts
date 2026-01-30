import type { ClinicsListParams, PaymentsListParams, UsersListParams, UserChartPeriod } from './types';

export const superAdminKeys = {
  all: ['super-admin'] as const,
  stats: () => [...superAdminKeys.all, 'stats'] as const,
  userChart: (period: UserChartPeriod) => [...superAdminKeys.all, 'user-chart', period] as const,
  users: () => [...superAdminKeys.all, 'users'] as const,
  usersList: (params?: UsersListParams) => [...superAdminKeys.users(), 'list', params] as const,
  clinics: () => [...superAdminKeys.all, 'clinics'] as const,
  clinicsList: (params?: ClinicsListParams) => [...superAdminKeys.clinics(), 'list', params] as const,
  payments: () => [...superAdminKeys.all, 'payments'] as const,
  paymentsList: (params?: PaymentsListParams) => [...superAdminKeys.payments(), 'list', params] as const,
  deleteUser: ['super-admin', 'delete-user'] as const,
  toggleSuperAdmin: ['super-admin', 'toggle-super'] as const,
  changeSubscription: ['super-admin', 'change-subscription'] as const,
};
