import { Link, useRouterState } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import {
  ChartBar,
  Users,
  Buildings,
  CurrencyCircleDollar,
  SignOut
} from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { authClient } from '@/lib/auth-client';

const navItems = [
  { path: '/dashboard', label: 'sidebar.dashboard', icon: ChartBar },
  { path: '/users', label: 'sidebar.users', icon: Users },
  { path: '/clinics', label: 'sidebar.clinics', icon: Buildings },
  { path: '/transactions', label: 'sidebar.transactions', icon: CurrencyCircleDollar }
];

export function Sidebar() {
  const { t } = useTranslation();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const handleSignOut = async () => {
    await authClient.signOut();
    window.location.href = '/sign-in';
  };

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-border bg-background-surface h-full">
      <div className="flex items-center gap-2 p-4 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <span className="text-white font-bold text-sm">SA</span>
        </div>
        <span className="font-semibold">Super Admin</span>
      </div>
      <nav className="flex-1 p-4">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-light text-primary'
                      : 'text-text-secondary hover:bg-background-elevated hover:text-text-primary'
                  )}
                >
                  <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
                  {t(item.label)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-text-secondary hover:text-error"
          onClick={handleSignOut}
        >
          <SignOut size={20} />
          {t('auth.signOut')}
        </Button>
      </div>
    </aside>
  );
}
