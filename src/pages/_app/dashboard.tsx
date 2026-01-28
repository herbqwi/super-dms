import { PageLayout } from '@/components/common/page-layout';
import { KpiCardsSection } from '@/components/pages/_app/dashboard/kpi-cards-section';
import { UserGrowthSection } from '@/components/pages/_app/dashboard/user-growth-section';
import { RecentUsersSection } from '@/components/pages/_app/dashboard/recent-users-section';

export function DashboardPage() {
  return (
    <PageLayout>
      <div className="flex flex-col gap-6 p-6">
        <KpiCardsSection />
        <UserGrowthSection />
        <RecentUsersSection />
      </div>
    </PageLayout>
  );
}
