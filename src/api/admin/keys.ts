import { queryOptions } from "@tanstack/react-query";

import {
  getAdminStats,
  getUserGrowth,
  getAdminUsers,
  getAdminUser,
  getAdminOrganizations,
  getAdminTransactions,
} from "./requests";

export const adminKeys = {
  all: ["admin"] as const,
  stats: () => [...adminKeys.all, "stats"] as const,
  userGrowth: (period: string) =>
    [...adminKeys.all, "user-growth", period] as const,
  users: () => [...adminKeys.all, "users"] as const,
  usersLists: () => [...adminKeys.users(), "list"] as const,
  usersList: (params: {
    page: number;
    limit: number;
    search?: string;
    isSuperAdmin?: string;
  }) => [...adminKeys.usersLists(), params] as const,
  user: (id: string) => [...adminKeys.users(), id] as const,
  organizations: () => [...adminKeys.all, "organizations"] as const,
  organizationsLists: () => [...adminKeys.organizations(), "list"] as const,
  organizationsList: (params: {
    page: number;
    limit: number;
    search?: string;
  }) => [...adminKeys.organizationsLists(), params] as const,
  organization: (id: string) => [...adminKeys.organizations(), id] as const,
  transactions: () => [...adminKeys.all, "transactions"] as const,
  transactionsList: (params: {
    page: number;
    limit: number;
    search?: string;
    status?: string;
  }) => [...adminKeys.transactions(), "list", params] as const,
};

export const adminQueries = {
  stats: () =>
    queryOptions({
      queryKey: adminKeys.stats(),
      queryFn: getAdminStats,
    }),
  userGrowth: (period: "weekly" | "monthly") =>
    queryOptions({
      queryKey: adminKeys.userGrowth(period),
      queryFn: () => getUserGrowth(period),
    }),
  usersList: (params: {
    page: number;
    limit: number;
    search?: string;
    isSuperAdmin?: string;
  }) =>
    queryOptions({
      queryKey: adminKeys.usersList(params),
      queryFn: () => getAdminUsers(params),
    }),
  user: (id: string) =>
    queryOptions({
      queryKey: adminKeys.user(id),
      queryFn: () => getAdminUser(id),
      enabled: !!id,
    }),
  organizationsList: (params: {
    page: number;
    limit: number;
    search?: string;
  }) =>
    queryOptions({
      queryKey: adminKeys.organizationsList(params),
      queryFn: () => getAdminOrganizations(params),
    }),
  transactionsList: (params: {
    page: number;
    limit: number;
    search?: string;
    status?: string;
  }) =>
    queryOptions({
      queryKey: adminKeys.transactionsList(params),
      queryFn: () => getAdminTransactions(params),
    }),
};
