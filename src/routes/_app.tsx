import { Outlet, createFileRoute, redirect } from '@tanstack/react-router';

import { MobileSidebarDrawer, Sidebar } from '@/components/pages/_app/side-bar';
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
    <main className="flex-1 flex overflow-y-hidden h-dvh">
      <Sidebar />
      <MobileSidebarDrawer className="md:hidden" />
      <div className="flex-1 min-w-0 flex flex-col overflow-y-hidden">
        <div className="flex-1 min-h-0 overflow-y-hidden">
          <Outlet />
        </div>
      </div>
    </main>
  );
}
