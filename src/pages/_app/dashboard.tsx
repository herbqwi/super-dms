import { PageLayout } from '@/components/common/page-layout';
import {
  AllCustomersTableSection,
  KpiCardsSection,
  TotalVisitorsSection
} from '@/components/pages/_app/dashboard';

export function DashboardPage() {
  return (
    <PageLayout>
      <div className="flex flex-col gap-y-2.5 md:gap-y-4 p-2.5 md:p-6 w-full">
        <KpiCardsSection />
        <TotalVisitorsSection />
        <AllCustomersTableSection />
      </div>
    </PageLayout>
  );
}
