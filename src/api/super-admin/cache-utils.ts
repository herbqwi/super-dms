import type { QueryClient } from '@tanstack/react-query';

import { superAdminKeys } from './keys';

export function invalidateSuperAdminQueries(queryClient: QueryClient) {
  queryClient.invalidateQueries({ queryKey: superAdminKeys.all });
}

export function invalidateUsersQueries(queryClient: QueryClient) {
  queryClient.invalidateQueries({ queryKey: superAdminKeys.users() });
}

export function invalidateClinicsQueries(queryClient: QueryClient) {
  queryClient.invalidateQueries({ queryKey: superAdminKeys.clinics() });
}

export function invalidatePaymentsQueries(queryClient: QueryClient) {
  queryClient.invalidateQueries({ queryKey: superAdminKeys.payments() });
}

export function invalidateStatsQueries(queryClient: QueryClient) {
  queryClient.invalidateQueries({ queryKey: superAdminKeys.stats() });
}
