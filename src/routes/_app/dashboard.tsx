import { createFileRoute } from '@tanstack/react-router';

import { adminQueries } from '@/api/admin';
import { DashboardPage } from '@/pages/_app/dashboard';

export const Route = createFileRoute('/_app/dashboard')({
  loader: async (opts) => {
    const { queryClient } = opts.context;
    await Promise.all([
      queryClient.ensureQueryData(adminQueries.stats()),
      queryClient.ensureQueryData(adminQueries.userGrowth('weekly')),
      queryClient.ensureQueryData(adminQueries.usersList({ page: 1, limit: 10 }))
    ]);
  },
  component: DashboardPage
});
