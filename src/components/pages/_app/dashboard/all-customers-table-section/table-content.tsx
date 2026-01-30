import { ShieldCheckIcon, UsersIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

import { Badge } from '@/components/ui/badge';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import type { AllCustomersTableHook } from '@/hooks/pages/_app/dashboard/all-customers-table';

interface AllCustomersTableDataTableProps {
  allCustomersTable: AllCustomersTableHook;
}

export function AllCustomersTableDataTable(
  props: AllCustomersTableDataTableProps
) {
  const { t } = useTranslation();
  const table = props.allCustomersTable;

  return (
    <div className="rounded-lg md:rounded-xl overflow-hidden">
      <Table containerClassName="hide-scrollbar">
        <TableHeader>
          <TableRow className="h-11 md:h-13 hover:bg-background-base">
            <TableHead className="text-start xl:text-center text-sm md:text-sm font-semibold px-3 md:px-4 max-w-[120px] xl:max-w-none">
              {t('dashboard.superAdmin.usersTable.headers.name' as never)}
            </TableHead>
            <TableHead className="text-start xl:text-center text-sm md:text-sm font-semibold px-3 md:px-4 hidden sm:table-cell">
              {t('dashboard.superAdmin.usersTable.headers.email' as never)}
            </TableHead>
            <TableHead className="text-start xl:text-center text-sm md:text-sm font-semibold px-3 md:px-4 hidden sm:table-cell">
              {t('dashboard.superAdmin.usersTable.headers.clinics' as never)}
            </TableHead>
            <TableHead className="text-start xl:text-center text-sm md:text-sm font-semibold px-3 md:px-4">
              {t('dashboard.superAdmin.usersTable.headers.role' as never)}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {table.users.map((user) => (
            <TableRow
              key={user.id}
              className="h-12 md:h-14"
            >
              <TableCell className="text-start xl:text-center text-sm md:text-sm text-text-primary px-3 md:px-4 max-w-[120px] xl:max-w-none">
                <span className="block truncate xl:overflow-visible xl:whitespace-normal">{user.name}</span>
              </TableCell>
              <TableCell className="text-start xl:text-center text-sm md:text-sm text-text-secondary px-3 md:px-4 hidden sm:table-cell">
                <span>{user.email || '-'}</span>
              </TableCell>
              <TableCell className="text-start xl:text-center text-sm md:text-sm text-text-secondary px-3 md:px-4 hidden sm:table-cell">
                <span>{user.clinicsCount}</span>
              </TableCell>
              <TableCell className="text-start xl:text-center px-3 md:px-4">
                {user.isSuperAdmin ? (
                  <Badge
                    variant="success"
                    icon={<ShieldCheckIcon weight="bold" />}
                    className="text-xs md:text-xs px-2 md:px-2.5 py-0.5"
                  >
                    <span className="hidden sm:inline">
                      {t('dashboard.superAdmin.usersTable.superAdmin' as never)}
                    </span>
                  </Badge>
                ) : (
                  <Badge
                    variant="secondary"
                    className="text-xs md:text-xs px-2 md:px-2.5 py-0.5"
                  >
                    <span className="hidden sm:inline">
                      {t('dashboard.superAdmin.usersTable.user' as never)}
                    </span>
                  </Badge>
                )}
              </TableCell>
            </TableRow>
          ))}
          {!table.users.length && (
            <tr className="hover:bg-transparent">
              <TableCell colSpan={4} className="py-8 md:py-12">
                <Empty className="border-0 p-0 min-h-[150px] md:min-h-[400px] flex items-center justify-center">
                  <EmptyHeader className="text-center">
                    <EmptyMedia variant="icon" className="mx-auto mb-2">
                      <UsersIcon className="size-5 md:size-5" />
                    </EmptyMedia>
                    <EmptyTitle className="text-base md:text-base">
                      {t('dashboard.superAdmin.usersTable.emptyTitle' as never)}
                    </EmptyTitle>
                    <EmptyDescription className="text-sm md:text-sm">
                      {t('dashboard.superAdmin.usersTable.emptyDescription' as never)}
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </TableCell>
            </tr>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
