import { createFileRoute } from '@tanstack/react-router';

import { TransactionsPage } from '@/pages/_app/transactions';

export const Route = createFileRoute('/_app/transactions')({
  component: TransactionsPage
});
