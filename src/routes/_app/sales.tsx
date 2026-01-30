import { paymentsListQueryOptions } from '@/api/super-admin/query-options';
import { createFileRoute } from '@tanstack/react-router';

import { SalesPage } from '@/pages/_app/sales';

export const Route = createFileRoute('/_app/sales')({
  loader: ({ context }) => {
    context.queryClient.prefetchQuery(paymentsListQueryOptions());
  },
  component: SalesPage
});
