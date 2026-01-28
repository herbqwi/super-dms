import { useMemo } from 'react';

import { format } from 'date-fns';
import type { ColumnDef } from '@tanstack/react-table';
import { useTranslation } from 'react-i18next';

import { DataTablePage } from '@/components/common/data-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAdminUsers, type AdminUser } from '@/api/admin';

export function RecentUsersSection() {
  const { t } = useTranslation();
  const { data } = useAdminUsers({ page: 1, limit: 10 });
  const columns = useMemo<ColumnDef<AdminUser>[]>(() => {
    return [
      {
        accessorKey: 'name',
        header: t('users.name'),
        cell: (info) => (
          <span className="font-medium">{info.getValue<string>()}</span>
        )
      },
      {
        accessorKey: 'email',
        header: t('users.email')
      },
      {
        accessorKey: 'isSuperAdmin',
        header: t('users.role'),
        cell: (info) =>
          info.row.original.isSuperAdmin ? (
            <Badge variant="default">{t('users.superAdmin')}</Badge>
          ) : (
            <Badge variant="secondary">{t('users.regularUser')}</Badge>
          )
      },
      {
        accessorKey: 'createdAt',
        header: t('users.createdAt'),
        cell: (info) =>
          format(new Date(info.row.original.createdAt), 'MMM d, yyyy')
      }
    ];
  }, [t]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('dashboard.recentUsers')}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <DataTablePage
          columns={columns}
          data={data?.data ?? []}
          pageSize={10}
          searchFields={['name', 'email']}
          labels={{ emptyTitle: t('common.noData') }}
        />
      </CardContent>
    </Card>
  );
}
