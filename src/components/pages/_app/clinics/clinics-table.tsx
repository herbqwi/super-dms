import {
  BuildingsIcon,
  CaretLeftIcon,
  CaretRightIcon,
  GearIcon,
  MagnifyingGlassIcon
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
import { useClinics } from '@/hooks/pages/_app/clinics';

import { ChangeSubscriptionDialog } from './change-subscription-dialog';

function getSubscriptionBadgeVariant(status: string | null): 'success' | 'secondary' | 'destructive' | 'outline' {
  switch (status) {
    case 'active':
      return 'success';
    case 'trialing':
      return 'secondary';
    case 'canceled':
    case 'past_due':
      return 'destructive';
    default:
      return 'outline';
  }
}

export function ClinicsTable() {
  const { t } = useTranslation();
  const clinics = useClinics();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    clinics.handleSearchChange(e.target.value);
  };

  return (
    <Card className="gap-y-2 md:gap-y-4">
      <CardHeader className="gap-1 pb-0">
        <CardTitle className="flex items-center gap-2 text-text-primary text-base md:text-lg font-semibold">
          {t('clinicsPage.title' as never)}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 md:gap-4">
        <div className="flex items-center gap-2">
          <Input
            value={clinics.searchTerm}
            onChange={handleSearchChange}
            prefixIcon={
              <MagnifyingGlassIcon
                className="size-4 text-text-secondary"
                weight="regular"
              />
            }
            placeholder={t('clinicsPage.searchPlaceholder' as never)}
            className="flex-1 max-w-md"
          />
        </div>
        <div className="rounded-lg md:rounded-xl overflow-hidden">
          <Table containerClassName="hide-scrollbar">
            <TableHeader>
              <TableRow className="h-11 md:h-13 hover:bg-background-base">
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4">
                  {t('clinicsPage.table.name' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden sm:table-cell">
                  {t('clinicsPage.table.owner' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden md:table-cell">
                  {t('clinicsPage.table.members' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden lg:table-cell">
                  {t('clinicsPage.table.patients' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4">
                  {t('clinicsPage.table.subscription' as never)}
                </TableHead>
                <TableHead className="text-end text-sm font-semibold px-3 md:px-4">
                  {t('clinicsPage.table.actions' as never)}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clinics.clinics.map((clinic) => (
                <TableRow key={clinic.id} className="h-12 md:h-14">
                  <TableCell className="text-start text-sm text-text-primary px-3 md:px-4">
                    <span className="block truncate max-w-[150px]">{clinic.name}</span>
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden sm:table-cell">
                    <div className="flex flex-col">
                      <span className="truncate max-w-[150px]">{clinic.ownerName}</span>
                      <span className="text-xs text-text-tertiary truncate max-w-[150px]">
                        {clinic.ownerEmail}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden md:table-cell">
                    {clinic.membersCount}
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden lg:table-cell">
                    {clinic.patientsCount}
                  </TableCell>
                  <TableCell className="text-start px-3 md:px-4">
                    <div className="flex flex-col gap-1">
                      <Badge
                        variant={getSubscriptionBadgeVariant(clinic.subscriptionStatus)}
                        className="text-xs px-2 py-0.5 w-fit"
                      >
                        {clinic.subscriptionPlan ?? t('clinicsPage.noPlan' as never)}
                      </Badge>
                      {clinic.subscriptionStatus && (
                        <span className="text-xs text-text-tertiary">
                          {clinic.subscriptionStatus}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-end px-3 md:px-4">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="equal"
                            className="size-8"
                            onClick={() => clinics.openChangeSubscriptionDialog(clinic)}
                          >
                            <GearIcon className="size-4" weight="regular" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          {t('clinicsPage.changeSubscription' as never)}
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                </TableRow>
              ))}
              {!clinics.clinics.length && !clinics.isLoading && (
                <tr className="hover:bg-transparent">
                  <TableCell colSpan={6} className="py-8 md:py-12">
                    <Empty className="border-0 p-0 min-h-[200px] flex items-center justify-center">
                      <EmptyHeader className="text-center">
                        <EmptyMedia variant="icon" className="mx-auto mb-2">
                          <BuildingsIcon className="size-5" />
                        </EmptyMedia>
                        <EmptyTitle>
                          {t('clinicsPage.emptyTitle' as never)}
                        </EmptyTitle>
                        <EmptyDescription>
                          {t('clinicsPage.emptyDescription' as never)}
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
            {t('clinicsPage.pagination.summary' as never, {
              total: clinics.totalCount
            })}
          </span>
          <div className="flex items-center gap-1.5 md:gap-2">
            <Button
              variant="outline"
              size="equal"
              className="size-8 md:size-auto md:gap-1.5 md:px-4 md:ps-3 md:h-10"
              prefixIcon={CaretLeftIcon}
              prefixIconProps={{ className: 'size-4 rtl:rotate-180', weight: 'regular' }}
              disabled={clinics.page === 1}
              onClick={clinics.goToPreviousPage}
            >
              <span className="hidden md:inline">
                {t('clinicsPage.pagination.previous' as never)}
              </span>
            </Button>
            <Button
              variant="outline"
              size="equal"
              className="size-8 md:size-auto md:gap-1.5 md:ps-4 md:pe-3 md:h-10"
              suffixIcon={CaretRightIcon}
              suffixIconProps={{ className: 'size-4 rtl:rotate-180', weight: 'regular' }}
              disabled={clinics.page === clinics.totalPages}
              onClick={clinics.goToNextPage}
            >
              <span className="hidden md:inline">
                {t('clinicsPage.pagination.next' as never)}
              </span>
            </Button>
          </div>
        </div>
      </CardFooter>
      <ChangeSubscriptionDialog clinics={clinics} />
    </Card>
  );
}
