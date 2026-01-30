import { PageLayout } from '@/components/common/page-layout';
import { ClinicsTable } from '@/components/pages/_app/clinics';

export function ClinicsPage() {
  return (
    <PageLayout>
      <div className="flex flex-col gap-y-2.5 md:gap-y-4 p-2.5 md:p-6 w-full">
        <ClinicsTable />
      </div>
    </PageLayout>
  );
}
