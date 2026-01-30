import {
  BuildingsIcon,
  ChartBarIcon,
  CreditCardIcon,
  GearIcon,
  UsersIcon
} from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

import { NavigationLink } from './navigation-link';
import { Separator } from '@/components/ui/separator';
import type { SidebarHook } from '@/hooks/pages/_app';

const MAIN_LINKS = [
  {
    icon: ChartBarIcon,
    labelKey: 'sidebar.dashboard',
    href: '/dashboard'
  },
  {
    icon: UsersIcon,
    labelKey: 'sidebar.users',
    href: '/users'
  },
  {
    icon: BuildingsIcon,
    labelKey: 'sidebar.clinics',
    href: '/clinics'
  },
  {
    icon: CreditCardIcon,
    labelKey: 'sidebar.payments',
    href: '/sales'
  }
];

const SETTINGS_LINKS = [
  {
    icon: GearIcon,
    labelKey: 'sidebar.settings',
    href: '/settings'
  }
];

interface NavigationLinksProps {
  sidebar: SidebarHook;
  onNavigate?: () => void;
}

export function NavigationLinks(props: NavigationLinksProps) {
  const { t } = useTranslation();

  const renderLinks = (links: typeof MAIN_LINKS) =>
    links.map((navigationLink) => (
      <NavigationLink
        key={navigationLink.href}
        icon={navigationLink.icon}
        label={t(navigationLink.labelKey as never)}
        href={navigationLink.href}
        sidebar={props.sidebar}
        onNavigate={props.onNavigate}
      />
    ));

  return (
    <div className="flex flex-col gap-y-2 mt-1.5 xl:mt-4">
      {renderLinks(MAIN_LINKS)}
      <Separator />
      {renderLinks(SETTINGS_LINKS)}
    </div>
  );
}
