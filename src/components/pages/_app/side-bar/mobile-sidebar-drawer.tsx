import { useCallback, useEffect } from 'react';

import {
  Buildings,
  ChartBar,
  CurrencyCircleDollar,
  GearSix,
  Shield,
  SignOut,
  Users,
  X
} from '@phosphor-icons/react';
import type { IconProps } from '@phosphor-icons/react';
import { Link, useRouterState } from '@tanstack/react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import { Button, buttonVariants } from '@/components/ui/button';
import { useDirection } from '@/hooks/common';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/lib/utils';
import { useDialogsStore } from '@/stores/dialogs';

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

interface MobileSidebarDrawerProps {
  className?: string;
}

export function MobileSidebarDrawer(props: MobileSidebarDrawerProps) {
  const { t } = useTranslation();
  const direction = useDirection();
  const router = useRouterState();
  const currentPath = router.location.pathname;
  const isOpen = useDialogsStore((state) => state.isOpen('mobileSidebar'));
  const closeFn = useDialogsStore((state) => state.close);
  const close = useCallback(() => closeFn('mobileSidebar'), [closeFn]);

  const handleSignOut = async () => {
    await authClient.signOut();
    window.location.href = '/sign-in';
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        close();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, close]);

  const translateX = direction === 'rtl' ? '100%' : '-100%';

  return (
    <div className={props.className}>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={close}
            />
            <motion.aside
              initial={{ x: translateX }}
              animate={{ x: 0 }}
              exit={{ x: translateX }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={cn(
                'fixed inset-y-0 start-0 z-50 w-[85vw] max-w-72 bg-background-surface border-e flex flex-col safe-top safe-bottom'
              )}
            >
              <div className="flex items-center justify-between gap-2 p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <Shield className="size-5 text-white" weight="duotone" />
                  </div>
                  <span className="font-semibold">Super Admin</span>
                </div>
                <Button
                  variant="ghost"
                  size="equal"
                  onClick={close}
                  aria-label={t('common.close')}
                >
                  <X className="size-5" />
                </Button>
              </div>
              <nav className="flex-1 p-4 overflow-y-auto">
                <ul className="flex flex-col gap-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPath === item.path;
                    return (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          onClick={close}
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
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
