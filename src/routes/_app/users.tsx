import { createFileRoute } from '@tanstack/react-router';

import { UsersPage } from '@/pages/_app/users';

export const Route = createFileRoute('/_app/users')({
  component: UsersPage
});
