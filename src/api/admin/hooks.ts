import {
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";

import {
  onErrorOrganization,
  onErrorUser,
  onMutateDeleteOrganization,
  onMutateDeleteUser,
  onMutateGrantSuperAdmin,
  onMutateRevokeSuperAdmin,
  onMutateUpdateOrganization,
  onMutateUpdateUser,
  onSettledOrganization,
  onSettledOrganizationWithStats,
  onSettledUser,
  onSettledUserWithStats,
} from "./cache-utils";
import { adminQueries } from "./keys";
import {
  deleteAdminOrganization,
  deleteAdminUser,
  grantSuperAdmin,
  revokeSuperAdmin,
  updateAdminOrganization,
  updateAdminUser,
} from "./requests";
import type { UpdateOrganizationInput, UpdateUserInput } from "./types";

export function useAdminStats() {
  return useSuspenseQuery(adminQueries.stats());
}

export function useUserGrowth(period: "weekly" | "monthly") {
  return useSuspenseQuery(adminQueries.userGrowth(period));
}

export function useAdminUsers(params: {
  page: number;
  limit: number;
  search?: string;
  isSuperAdmin?: string;
}) {
  return useQuery(adminQueries.usersList(params));
}

export function useAdminUser(id: string) {
  return useQuery(adminQueries.user(id));
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserInput }) =>
      updateAdminUser(id, data),
    onMutate: async ({ id, data }) => {
      return onMutateUpdateUser(queryClient, id, data);
    },
    onError: (_, { id }, context) => {
      onErrorUser(queryClient, id, context);
    },
    onSettled: (_, __, { id }) => {
      onSettledUser(queryClient, id);
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteAdminUser(id),
    onMutate: async (id) => {
      return onMutateDeleteUser(queryClient, id);
    },
    onError: (_, id, context) => {
      onErrorUser(queryClient, id, context);
    },
    onSettled: (_, __, id) => {
      onSettledUserWithStats(queryClient, id);
    },
  });
}

export function useGrantSuperAdmin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => grantSuperAdmin(id),
    onMutate: async (id) => {
      return onMutateGrantSuperAdmin(queryClient, id);
    },
    onError: (_, id, context) => {
      onErrorUser(queryClient, id, context);
    },
    onSettled: (_, __, id) => {
      onSettledUser(queryClient, id);
    },
  });
}

export function useRevokeSuperAdmin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => revokeSuperAdmin(id),
    onMutate: async (id) => {
      return onMutateRevokeSuperAdmin(queryClient, id);
    },
    onError: (_, id, context) => {
      onErrorUser(queryClient, id, context);
    },
    onSettled: (_, __, id) => {
      onSettledUser(queryClient, id);
    },
  });
}

export function useAdminOrganizations(params: {
  page: number;
  limit: number;
  search?: string;
}) {
  return useQuery(adminQueries.organizationsList(params));
}

export function useUpdateOrganization() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOrganizationInput }) =>
      updateAdminOrganization(id, data),
    onMutate: async ({ id, data }) => {
      return onMutateUpdateOrganization(queryClient, id, data);
    },
    onError: (_, { id }, context) => {
      onErrorOrganization(queryClient, id, context);
    },
    onSettled: (_, __, { id }) => {
      onSettledOrganization(queryClient, id);
    },
  });
}

export function useDeleteOrganization() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteAdminOrganization(id),
    onMutate: async (id) => {
      return onMutateDeleteOrganization(queryClient, id);
    },
    onError: (_, id, context) => {
      onErrorOrganization(queryClient, id, context);
    },
    onSettled: (_, __, id) => {
      onSettledOrganizationWithStats(queryClient, id);
    },
  });
}

export function useAdminTransactions(params: {
  page: number;
  limit: number;
  search?: string;
  status?: string;
}) {
  return useQuery(adminQueries.transactionsList(params));
}
