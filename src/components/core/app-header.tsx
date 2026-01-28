import { useState } from 'react';

import {
  CaretDownIcon,
  GearIcon,
  ListIcon,
  SignOutIcon,
  XIcon
} from '@phosphor-icons/react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent } from '@/components/ui/dialog';
import { Menu, MenuGroup, MenuItem, MenuPopup, MenuTrigger } from '@/components/ui/menu';
import { Separator } from '@/components/ui/separator';
import { UserAvatar } from '@/components/ui/avatar';
import { useBreakpoint } from '@/hooks/common';
import { useDialogsStore } from '@/stores/dialogs';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/utils/common';

export function AppHeader() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const router = useRouterState();
  const queryClient = useQueryClient();
  const { isMobile } = useBreakpoint();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const session = authClient.useSession();
  const userName = session.data?.user?.name || session.data?.user?.email || 'Admin';
  const userEmail = session.data?.user?.email || '';
  const userImage = session.data?.user?.image;

  const currentPath = router.location.pathname;
  const currentPageTitle = getPageTitle(currentPath, t);

  const handlePrefetchSettings = () => {
    router.matches.find((m) => m.routeId === '/_app/settings');
  };

  const handleSettings = () => {
    navigate({ to: '/settings' });
  };

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
    } catch (error) {
      void error;
    }
    queryClient.clear();
    window.location.href = '/sign-in';
  };

  const openFn = useDialogsStore((state) => state.open);
  const openMobileSidebar = () => openFn('mobileSidebar');
  const closeProfileMenu = () => setIsProfileMenuOpen(false);

  const profileHeader = (
    <div className="flex items-center gap-3 px-3 py-3 border-b border-border">
      <UserAvatar name={userName} imageUrl={userImage} size="lg" />
      <div className="flex flex-col min-w-0">
        <p className="text-base font-medium text-text-primary truncate">
          {session.data?.user?.name || t('header.noName')}
        </p>
        <p className="text-sm text-text-tertiary truncate">{userEmail}</p>
      </div>
    </div>
  );

  const desktopMenuContent = (
    <>
      {profileHeader}
      <MenuGroup className="p-1.5">
        <MenuItem
          className="cursor-pointer"
          onClick={handleSettings}
          onMouseEnter={handlePrefetchSettings}
        >
          <GearIcon className="size-5" weight="duotone" />
          {t('header.settings')}
        </MenuItem>
        <MenuItem
          className="cursor-pointer"
          variant="destructive"
          onClick={handleSignOut}
        >
          <SignOutIcon className="size-5" />
          {t('header.signOut')}
        </MenuItem>
      </MenuGroup>
    </>
  );

  const mobileMenuContent = (
    <>
      <div className="flex items-center justify-between px-4 py-4 border-b border-border">
        <h3 className="text-base font-semibold text-text-primary">
          {t('header.profile')}
        </h3>
        <DialogClose asChild>
          <button
            type="button"
            className="flex items-center justify-center cursor-pointer size-8 rounded-lg hover:bg-background-subtle transition-colors"
            aria-label={t('common.close')}
          >
            <XIcon className="size-5 text-text-secondary" weight="bold" />
          </button>
        </DialogClose>
      </div>
      {profileHeader}
      <div className="p-2">
        <button
          type="button"
          className="relative z-10 flex min-h-10 cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-text-primary outline-none transition-colors duration-200 w-full hover:bg-secondary"
          onClick={() => {
            closeProfileMenu();
            handleSettings();
          }}
        >
          <GearIcon className="size-5" weight="duotone" />
          {t('header.settings')}
        </button>
        <button
          type="button"
          className="relative z-10 flex min-h-10 cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-error outline-none transition-colors duration-200 w-full hover:bg-secondary"
          onClick={() => {
            closeProfileMenu();
            handleSignOut();
          }}
        >
          <SignOutIcon className="size-5" />
          {t('header.signOut')}
        </button>
      </div>
    </>
  );

  return (
    <div className="flex items-center justify-between ps-3 md:ps-6 border-b border-border-default bg-background-base">
      <div className="flex items-center gap-x-2">
        <Button
          variant="ghost"
          size="equal"
          className="md:hidden"
          onClick={openMobileSidebar}
          prefixIcon={ListIcon}
          prefixIconProps={{ className: 'size-5', weight: 'regular' }}
          aria-label={t('common.menu')}
        />
        <span className="hidden md:block text-sm font-medium text-text-primary">
          {currentPageTitle}
        </span>
        <span className="md:hidden text-sm font-medium text-text-primary truncate max-w-[150px]">
          {currentPageTitle}
        </span>
      </div>
      <div className="flex items-center">
        <Separator orientation="vertical" containerClassName="h-12 md:h-16" />
        {isMobile ? (
          <Dialog open={isProfileMenuOpen} onOpenChange={setIsProfileMenuOpen}>
            <Button
              className="h-12 p-0 hover:bg-primary/5 rounded-none active:bg-primary/8 px-2.5 flex items-center gap-2 cursor-pointer outline-none"
              variant="ghost"
              size="equal"
              onClick={() => setIsProfileMenuOpen(true)}
            >
              <UserAvatar name={userName} imageUrl={userImage} size="sm" />
            </Button>
            <DialogContent
              className={cn(
                'max-h-[90dvh] rounded-t-2xl border-0 shadow-xl p-0 top-auto bottom-0 translate-y-0',
                'data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom max-md:gap-0'
              )}
              showCloseButton={false}
            >
              {mobileMenuContent}
            </DialogContent>
          </Dialog>
        ) : (
          <Menu>
            <MenuTrigger
              className="h-14 md:h-16 p-0 hover:bg-primary/5 rounded-none active:bg-primary/8 px-3 md:ps-3 md:pe-5 flex items-center gap-2 cursor-pointer outline-none"
              render={<div />}
            >
              <UserAvatar name={userName} imageUrl={userImage} size="md" />
              <div className="hidden md:flex flex-col items-start max-w-32">
                <p className="text-sm group-hover:text-primary duration-200 transition-colors truncate w-full">
                  {session.data?.user?.name || t('header.noName')}
                </p>
                <p className="text-xs text-text-tertiary group-hover:text-text-secondary duration-200 transition-colors truncate w-full">
                  {t('header.superAdmin')}
                </p>
              </div>
              <CaretDownIcon className="hidden md:block size-4.5 text-text-tertiary ms-1.5 group-hover:text-text-secondary duration-200 transition-colors" />
            </MenuTrigger>
            <MenuPopup
              align="end"
              className="w-72 p-0 overflow-hidden bg-linear-to-b from-background-overlay via-background-overlay to-background-surface/50"
            >
              {desktopMenuContent}
            </MenuPopup>
          </Menu>
        )}
      </div>
    </div>
  );
}

function getPageTitle(path: string, t: (key: string) => string): string {
  const routes: Record<string, string> = {
    '/dashboard': t('sidebar.dashboard'),
    '/users': t('sidebar.users'),
    '/clinics': t('sidebar.clinics'),
    '/transactions': t('sidebar.transactions'),
    '/settings': t('sidebar.settings')
  };
  return routes[path] || t('sidebar.dashboard');
}
