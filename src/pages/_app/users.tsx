import { PageLayout } from '@/components/common/page-layout';
import { UsersTable } from '@/components/pages/_app/users';

export function UsersPage() {
  return (
    <PageLayout>
      <div className="flex flex-col gap-y-2.5 md:gap-y-4 p-2.5 md:p-6 w-full">
        <UsersTable />
      </div>
    </PageLayout>
  );
}
