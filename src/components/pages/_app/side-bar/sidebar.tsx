import { Link, useRouterState } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import {
  Buildings,
  ChartBar,
  CurrencyCircleDollar,
  GearSix,
  Shield,
  SignOut,
  Users
} from '@phosphor-icons/react';
import type { IconProps } from '@phosphor-icons/react';

import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { authClient } from '@/lib/auth-client';

const navItems = [
  { path: '/dashboard', label: 'sidebar.dashboard', icon: ChartBar },
  { path: '/users', label: 'sidebar.users', icon: Users },
  { path: '/clinics', label: 'sidebar.clinics', icon: Buildings },
  { path: '/transactions', label: 'sidebar.transactions', icon: CurrencyCircleDollar },
  { path: '/settings', label: 'sidebar.settings', icon: GearSix }
];

const DEFAULT_ICON_PROPS: IconProps = {
  weight: 'duotone',
  className: 'size-5 shrink-0'
};

export function Sidebar() {
  const { t } = useTranslation();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const handleSignOut = async () => {
    await authClient.signOut();
    window.location.href = '/sign-in';
  };

  return (
    <aside className="hidden md:flex flex-col w-64 border-e border-border bg-background-surface h-full">
      <div className="flex items-center gap-2 p-4 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Shield className="size-5 text-white" weight="duotone" />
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
                    buttonVariants({
                      variant: isActive ? 'secondary' : 'ghost',
                      size: 'md'
                    }),
                    'justify-start rounded-lg overflow-hidden'
                  )}
                >
                  <Icon {...DEFAULT_ICON_PROPS} />
                  <span className="text-sm font-medium w-full text-start whitespace-nowrap">
                    {t(item.label)}
                  </span>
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
          <SignOut {...DEFAULT_ICON_PROPS} />
          {t('auth.signOut')}
        </Button>
      </div>
    </aside>
  );
}
