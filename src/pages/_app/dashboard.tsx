import { useTranslation } from 'react-i18next';

import { KpiCardsSection } from '@/components/pages/_app/dashboard/kpi-cards-section';
import { UserGrowthSection } from '@/components/pages/_app/dashboard/user-growth-section';
import { RecentUsersSection } from '@/components/pages/_app/dashboard/recent-users-section';

export function DashboardPage() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">{t('dashboard.title')}</h1>
      <KpiCardsSection />
      <UserGrowthSection />
      <RecentUsersSection />
    </div>
  );
}
