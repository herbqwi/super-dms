import { PageLayout } from '@/components/common/page-layout';
import { PaymentsTable } from '@/components/pages/_app/sales/payments-table';

export function SalesPage() {
  return (
    <PageLayout>
      <div className="flex flex-col gap-y-2.5 md:gap-y-4 p-2.5 md:p-6 w-full">
        <PaymentsTable />
      </div>
    </PageLayout>
  );
}
