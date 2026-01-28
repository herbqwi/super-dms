import type { QueryClient } from "@tanstack/react-query";

import { createCacheUtils, type OptimisticContext } from "../common";
import { adminKeys } from "./keys";
import type {
  AdminOrganization,
  AdminUser,
  PaginatedResponse,
  UpdateOrganizationInput,
  UpdateUserInput,
} from "./types";

type UserListResponse = PaginatedResponse<AdminUser>;
type OrganizationListResponse = PaginatedResponse<AdminOrganization>;

export type UserOptimisticContext = OptimisticContext<
  AdminUser,
  UserListResponse
>;
export type OrganizationOptimisticContext = OptimisticContext<
  AdminOrganization,
  OrganizationListResponse
>;

const userCacheUtils = createCacheUtils<
  AdminUser,
  UserListResponse,
  UpdateUserInput,
  AdminUser
>({
  keys: {
    all: adminKeys.users(),
    lists: adminKeys.usersLists,
    detail: adminKeys.user,
  },
});

const organizationCacheUtils = createCacheUtils<
  AdminOrganization,
  OrganizationListResponse,
  UpdateOrganizationInput,
  AdminOrganization
>({
  keys: {
    all: adminKeys.organizations(),
    lists: adminKeys.organizationsLists,
    detail: adminKeys.organization,
  },
});

export async function onMutateUpdateUser(
  queryClient: QueryClient,
  id: string,
  updates: Partial<UpdateUserInput>,
): Promise<UserOptimisticContext> {
  return userCacheUtils.onMutateUpdate(queryClient, id, updates);
}

export async function onMutateDeleteUser(
  queryClient: QueryClient,
  id: string,
): Promise<UserOptimisticContext> {
  return userCacheUtils.onMutateDelete(queryClient, id);
}

export async function onMutateGrantSuperAdmin(
  queryClient: QueryClient,
  id: string,
): Promise<UserOptimisticContext> {
  return userCacheUtils.onMutateUpdate(queryClient, id, {
    isSuperAdmin: true,
  } as unknown as Partial<UpdateUserInput>);
}

export async function onMutateRevokeSuperAdmin(
  queryClient: QueryClient,
  id: string,
): Promise<UserOptimisticContext> {
  return userCacheUtils.onMutateUpdate(queryClient, id, {
    isSuperAdmin: false,
  } as unknown as Partial<UpdateUserInput>);
}

export function onErrorUser(
  queryClient: QueryClient,
  id: string | undefined,
  context: UserOptimisticContext | undefined,
): void {
  userCacheUtils.onError(queryClient, id, context);
}

export function onSettledUser(queryClient: QueryClient, id?: string): void {
  userCacheUtils.onSettled(queryClient, id);
}

export function onSettledUserWithStats(
  queryClient: QueryClient,
  id?: string,
): void {
  userCacheUtils.onSettled(queryClient, id);
  queryClient.invalidateQueries({ queryKey: adminKeys.stats() });
}

export async function onMutateUpdateOrganization(
  queryClient: QueryClient,
  id: string,
  updates: Partial<UpdateOrganizationInput>,
): Promise<OrganizationOptimisticContext> {
  return organizationCacheUtils.onMutateUpdate(queryClient, id, updates);
}

export async function onMutateDeleteOrganization(
  queryClient: QueryClient,
  id: string,
): Promise<OrganizationOptimisticContext> {
  return organizationCacheUtils.onMutateDelete(queryClient, id);
}

export function onErrorOrganization(
  queryClient: QueryClient,
  id: string | undefined,
  context: OrganizationOptimisticContext | undefined,
): void {
  organizationCacheUtils.onError(queryClient, id, context);
}

export function onSettledOrganization(
  queryClient: QueryClient,
  id?: string,
): void {
  organizationCacheUtils.onSettled(queryClient, id);
}

export function onSettledOrganizationWithStats(
  queryClient: QueryClient,
  id?: string,
): void {
  organizationCacheUtils.onSettled(queryClient, id);
  queryClient.invalidateQueries({ queryKey: adminKeys.stats() });
}
