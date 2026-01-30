import {
  CaretLeftIcon,
  CaretRightIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  TrashIcon,
  UsersIcon
} from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip';
import { useUsers } from '@/hooks/pages/_app/users';

import { DeleteUserDialog } from './delete-user-dialog';
import { ToggleSuperAdminDialog } from './toggle-super-admin-dialog';

export function UsersTable() {
  const { t } = useTranslation();
  const users = useUsers();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    users.handleSearchChange(e.target.value);
  };

  return (
    <Card className="gap-y-2 md:gap-y-4">
      <CardHeader className="gap-1 pb-0">
        <CardTitle className="flex items-center gap-2 text-text-primary text-base md:text-lg font-semibold">
          {t('usersPage.title' as never)}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 md:gap-4">
        <div className="flex items-center gap-2">
          <Input
            value={users.searchTerm}
            onChange={handleSearchChange}
            prefixIcon={
              <MagnifyingGlassIcon
                className="size-4 text-text-secondary"
                weight="regular"
              />
            }
            placeholder={t('usersPage.searchPlaceholder' as never)}
            className="flex-1 max-w-md"
          />
        </div>
        <div className="rounded-lg md:rounded-xl overflow-hidden">
          <Table containerClassName="hide-scrollbar">
            <TableHeader>
              <TableRow className="h-11 md:h-13 hover:bg-background-base">
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4">
                  {t('usersPage.table.name' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden sm:table-cell">
                  {t('usersPage.table.email' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden md:table-cell">
                  {t('usersPage.table.clinics' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden lg:table-cell">
                  {t('usersPage.table.createdAt' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4">
                  {t('usersPage.table.role' as never)}
                </TableHead>
                <TableHead className="text-end text-sm font-semibold px-3 md:px-4">
                  {t('usersPage.table.actions' as never)}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.users.map((user) => (
                <TableRow key={user.id} className="h-12 md:h-14">
                  <TableCell className="text-start text-sm text-text-primary px-3 md:px-4">
                    <span className="block truncate max-w-[150px]">{user.name}</span>
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden sm:table-cell">
                    {user.email}
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden md:table-cell">
                    {user.clinicsCount}
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden lg:table-cell">
                    {user.createdAt}
                  </TableCell>
                  <TableCell className="text-start px-3 md:px-4">
                    {user.isSuperAdmin ? (
                      <Badge
                        variant="success"
                        icon={<ShieldCheckIcon weight="bold" />}
                        className="text-xs px-2 py-0.5"
                      >
                        {t('usersPage.superAdmin' as never)}
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-xs px-2 py-0.5">
                        {t('usersPage.user' as never)}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-end px-3 md:px-4">
                    <div className="flex items-center justify-end gap-1">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="equal"
                              className="size-8"
                              onClick={() => users.openToggleSuperAdminDialog(user)}
                            >
                              <ShieldCheckIcon className="size-4" weight="regular" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            {user.isSuperAdmin
                              ? t('usersPage.removeSuperAdmin' as never)
                              : t('usersPage.makeSuperAdmin' as never)}
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="equal"
                              className="size-8 text-destructive hover:text-destructive"
                              onClick={() => users.openDeleteDialog(user)}
                            >
                              <TrashIcon className="size-4" weight="regular" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            {t('usersPage.deleteUser' as never)}
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {!users.users.length && !users.isLoading && (
                <tr className="hover:bg-transparent">
                  <TableCell colSpan={6} className="py-8 md:py-12">
                    <Empty className="border-0 p-0 min-h-[200px] flex items-center justify-center">
                      <EmptyHeader className="text-center">
                        <EmptyMedia variant="icon" className="mx-auto mb-2">
                          <UsersIcon className="size-5" />
                        </EmptyMedia>
                        <EmptyTitle>
                          {t('usersPage.emptyTitle' as never)}
                        </EmptyTitle>
                        <EmptyDescription>
                          {t('usersPage.emptyDescription' as never)}
                        </EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  </TableCell>
                </tr>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
      <CardFooter className="w-full mt-auto">
        <div className="flex flex-row w-full items-center justify-between gap-2 md:gap-3 border-t border-border-default pt-3 md:pt-4 text-sm text-text-secondary">
          <span className="text-start shrink-0">
            {t('usersPage.pagination.summary' as never, {
              total: users.totalCount
            })}
          </span>
          <div className="flex items-center gap-1.5 md:gap-2">
            <Button
              variant="outline"
              size="equal"
              className="size-8 md:size-auto md:gap-1.5 md:px-4 md:ps-3 md:h-10"
              prefixIcon={CaretLeftIcon}
              prefixIconProps={{ className: 'size-4 rtl:rotate-180', weight: 'regular' }}
              disabled={users.page === 1}
              onClick={users.goToPreviousPage}
            >
              <span className="hidden md:inline">
                {t('usersPage.pagination.previous' as never)}
              </span>
            </Button>
            <Button
              variant="outline"
              size="equal"
              className="size-8 md:size-auto md:gap-1.5 md:ps-4 md:pe-3 md:h-10"
              suffixIcon={CaretRightIcon}
              suffixIconProps={{ className: 'size-4 rtl:rotate-180', weight: 'regular' }}
              disabled={users.page === users.totalPages}
              onClick={users.goToNextPage}
            >
              <span className="hidden md:inline">
                {t('usersPage.pagination.next' as never)}
              </span>
            </Button>
          </div>
        </div>
      </CardFooter>
      <DeleteUserDialog users={users} />
      <ToggleSuperAdminDialog users={users} />
    </Card>
  );
}
