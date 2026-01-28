import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { adminKeys } from './keys';
import {
  deleteAdminOrganization,
  deleteAdminUser,
  getAdminOrganizations,
  getAdminStats,
  getAdminTransactions,
  getAdminUser,
  getAdminUsers,
  getUserGrowth,
  grantSuperAdmin,
  revokeSuperAdmin,
  updateAdminOrganization,
  updateAdminUser
} from './requests';
import type { UpdateOrganizationInput, UpdateUserInput } from './types';

export function useAdminStats() {
  return useQuery({
    queryKey: adminKeys.stats(),
    queryFn: getAdminStats
  });
}

export function useUserGrowth(period: 'weekly' | 'monthly') {
  return useQuery({
    queryKey: adminKeys.userGrowth(period),
    queryFn: () => getUserGrowth(period)
  });
}

export function useAdminUsers(params: {
  page: number;
  limit: number;
  search?: string;
  isSuperAdmin?: string;
}) {
  return useQuery({
    queryKey: adminKeys.usersList(params),
    queryFn: () => getAdminUsers(params)
  });
}

export function useAdminUser(id: string) {
  return useQuery({
    queryKey: adminKeys.user(id),
    queryFn: () => getAdminUser(id),
    enabled: !!id
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserInput }) => updateAdminUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    }
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteAdminUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
      queryClient.invalidateQueries({ queryKey: adminKeys.stats() });
    }
  });
}

export function useGrantSuperAdmin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => grantSuperAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    }
  });
}

export function useRevokeSuperAdmin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => revokeSuperAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    }
  });
}

export function useAdminOrganizations(params: {
  page: number;
  limit: number;
  search?: string;
}) {
  return useQuery({
    queryKey: adminKeys.organizationsList(params),
    queryFn: () => getAdminOrganizations(params)
  });
}

export function useUpdateOrganization() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOrganizationInput }) =>
      updateAdminOrganization(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.organizations() });
    }
  });
}

export function useDeleteOrganization() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteAdminOrganization(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.organizations() });
      queryClient.invalidateQueries({ queryKey: adminKeys.stats() });
    }
  });
}

export function useAdminTransactions(params: {
  page: number;
  limit: number;
  search?: string;
  status?: string;
}) {
  return useQuery({
    queryKey: adminKeys.transactionsList(params),
    queryFn: () => getAdminTransactions(params)
  });
}
