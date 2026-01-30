import {
  CaretLeftIcon,
  CaretRightIcon,
  CreditCardIcon,
  MagnifyingGlassIcon
} from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

import { superAdmin } from '@/api/super-admin';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { useSalesTable } from '@/hooks/pages/_app/sales/sales-table';
import { formatCurrency } from '@/utils/common';

export function PaymentsTable() {
  const { t } = useTranslation();
  const sales = useSalesTable();

  const clinicsQuery = superAdmin.useGetClinics({ limit: 100 });
  const clinics = clinicsQuery.data?.data ?? [];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    sales.handleSearchChange(e.target.value);
  };

  return (
    <Card className="gap-y-2 md:gap-y-4">
      <CardHeader className="gap-1 pb-0">
        <CardTitle className="flex items-center gap-2 text-text-primary text-base md:text-lg font-semibold">
          {t('paymentsPage.title' as never)}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 md:gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
          <Input
            value={sales.searchTerm}
            onChange={handleSearchChange}
            prefixIcon={
              <MagnifyingGlassIcon
                className="size-4 text-text-secondary"
                weight="regular"
              />
            }
            placeholder={t('paymentsPage.searchPlaceholder' as never)}
            className="flex-1 max-w-md"
          />
          <Select
            value={sales.selectedClinicId}
            onValueChange={sales.handleClinicFilterChange}
          >
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder={t('paymentsPage.allClinics' as never)} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">
                {t('paymentsPage.allClinics' as never)}
              </SelectItem>
              {clinics.map((clinic) => (
                <SelectItem key={clinic.id} value={clinic.id}>
                  {clinic.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="rounded-lg md:rounded-xl overflow-hidden">
          <Table containerClassName="hide-scrollbar">
            <TableHeader>
              <TableRow className="h-11 md:h-13 hover:bg-background-base">
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4">
                  {t('paymentsPage.table.paymentNumber' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden sm:table-cell">
                  {t('paymentsPage.table.patient' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden md:table-cell">
                  {t('paymentsPage.table.clinic' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4">
                  {t('paymentsPage.table.amount' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden lg:table-cell">
                  {t('paymentsPage.table.method' as never)}
                </TableHead>
                <TableHead className="text-start text-sm font-semibold px-3 md:px-4 hidden lg:table-cell">
                  {t('paymentsPage.table.date' as never)}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.payments.map((payment) => (
                <TableRow key={payment.id} className="h-12 md:h-14">
                  <TableCell className="text-start text-sm text-text-primary px-3 md:px-4">
                    <div className="flex flex-col">
                      <span className="font-medium">{payment.paymentNumber}</span>
                      <span className="text-xs text-text-tertiary">
                        {payment.invoiceNumber}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden sm:table-cell">
                    {payment.patientName}
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden md:table-cell">
                    <span className="truncate max-w-[120px] block">
                      {payment.clinicName}
                    </span>
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-primary font-medium px-3 md:px-4">
                    {formatCurrency(payment.amount)}
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden lg:table-cell">
                    {payment.paymentMethod ?? '-'}
                  </TableCell>
                  <TableCell className="text-start text-sm text-text-secondary px-3 md:px-4 hidden lg:table-cell">
                    {payment.receivedAt}
                  </TableCell>
                </TableRow>
              ))}
              {!sales.payments.length && !sales.isLoading && (
                <tr className="hover:bg-transparent">
                  <TableCell colSpan={6} className="py-8 md:py-12">
                    <Empty className="border-0 p-0 min-h-[200px] flex items-center justify-center">
                      <EmptyHeader className="text-center">
                        <EmptyMedia variant="icon" className="mx-auto mb-2">
                          <CreditCardIcon className="size-5" />
                        </EmptyMedia>
                        <EmptyTitle>
                          {t('paymentsPage.emptyTitle' as never)}
                        </EmptyTitle>
                        <EmptyDescription>
                          {t('paymentsPage.emptyDescription' as never)}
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
            {t('paymentsPage.pagination.summary' as never, {
              total: sales.totalCount
            })}
          </span>
          <div className="flex items-center gap-1.5 md:gap-2">
            <Button
              variant="outline"
              size="equal"
              className="size-8 md:size-auto md:gap-1.5 md:px-4 md:ps-3 md:h-10"
              prefixIcon={CaretLeftIcon}
              prefixIconProps={{ className: 'size-4 rtl:rotate-180', weight: 'regular' }}
              disabled={sales.page === 1}
              onClick={sales.goToPreviousPage}
            >
              <span className="hidden md:inline">
                {t('paymentsPage.pagination.previous' as never)}
              </span>
            </Button>
            <Button
              variant="outline"
              size="equal"
              className="size-8 md:size-auto md:gap-1.5 md:ps-4 md:pe-3 md:h-10"
              suffixIcon={CaretRightIcon}
              suffixIconProps={{ className: 'size-4 rtl:rotate-180', weight: 'regular' }}
              disabled={sales.page === sales.totalPages}
              onClick={sales.goToNextPage}
            >
              <span className="hidden md:inline">
                {t('paymentsPage.pagination.next' as never)}
              </span>
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
