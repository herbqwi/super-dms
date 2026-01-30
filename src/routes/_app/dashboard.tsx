import {
  superAdminStatsQueryOptions,
  userChartQueryOptions
} from '@/api/super-admin/query-options';
import { createFileRoute } from '@tanstack/react-router';

import { DashboardPage } from '@/pages/_app/dashboard';

export const Route = createFileRoute('/_app/dashboard')({
  loader: ({ context }) => {
    context.queryClient.prefetchQuery(superAdminStatsQueryOptions());
    context.queryClient.prefetchQuery(userChartQueryOptions('weekly'));
  },
  component: DashboardPage
});
