import { createFileRoute } from '@tanstack/react-router';

import { adminQueries } from '@/api/admin';
import { TransactionsPage } from '@/pages/_app/transactions';

export const Route = createFileRoute('/_app/transactions')({
  loader: async (opts) => {
    const { queryClient } = opts.context;
    await queryClient.ensureQueryData(adminQueries.transactionsList({ page: 1, limit: 10 }));
  },
  component: TransactionsPage
});
