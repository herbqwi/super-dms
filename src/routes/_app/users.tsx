import { createFileRoute } from '@tanstack/react-router';

import { adminQueries } from '@/api/admin';
import { UsersPage } from '@/pages/_app/users';

export const Route = createFileRoute('/_app/users')({
  loader: async (opts) => {
    const { queryClient } = opts.context;
    await queryClient.ensureQueryData(adminQueries.usersList({ page: 1, limit: 10 }));
  },
  component: UsersPage
});
