import { Outlet, createFileRoute, redirect } from '@tanstack/react-router';

import { authClient } from '@/lib/auth-client';

export const Route = createFileRoute('/_auth')({
  beforeLoad: async () => {
    const session = await authClient.getSession();
    if (session.data?.user) {
      throw redirect({ to: '/dashboard' });
    }
  },
  component: AuthLayout
});

function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background-surface">
      <Outlet />
    </div>
  );
}
