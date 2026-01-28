import { Outlet, createFileRoute, redirect } from '@tanstack/react-router';

import { Sidebar } from '@/components/pages/_app/side-bar';
import { authClient } from '@/lib/auth-client';

export const Route = createFileRoute('/_app')({
  beforeLoad: async () => {
    const session = await authClient.getSession();
    if (!session.data?.user) {
      throw redirect({ to: '/sign-in' });
    }
  },
  component: AppLayout
});

function AppLayout() {
  return (
    <main className="flex h-dvh overflow-hidden">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <div className="flex-1 min-h-0 overflow-y-auto p-6">
          <Outlet />
        </div>
      </div>
    </main>
  );
}
