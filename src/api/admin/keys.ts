export const adminKeys = {
  all: ['admin'] as const,
  stats: () => [...adminKeys.all, 'stats'] as const,
  userGrowth: (period: string) => [...adminKeys.all, 'user-growth', period] as const,
  users: () => [...adminKeys.all, 'users'] as const,
  usersList: (params: { page: number; limit: number; search?: string; isSuperAdmin?: string }) =>
    [...adminKeys.users(), 'list', params] as const,
  user: (id: string) => [...adminKeys.users(), id] as const,
  organizations: () => [...adminKeys.all, 'organizations'] as const,
  organizationsList: (params: { page: number; limit: number; search?: string }) =>
    [...adminKeys.organizations(), 'list', params] as const,
  organization: (id: string) => [...adminKeys.organizations(), id] as const,
  transactions: () => [...adminKeys.all, 'transactions'] as const,
  transactionsList: (params: { page: number; limit: number; search?: string; status?: string }) =>
    [...adminKeys.transactions(), 'list', params] as const
};
