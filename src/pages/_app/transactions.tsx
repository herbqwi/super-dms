import { useState } from 'react';

import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';

import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { useAdminTransactions } from '@/api/admin';
import { Pagination } from '@/components/pages/_app/shared/pagination';

const statusOptions = [
  { value: '', label: 'All Statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'pending', label: 'Pending' },
  { value: 'partial', label: 'Partial' },
  { value: 'paid', label: 'Paid' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'cancelled', label: 'Cancelled' }
];

export function TransactionsPage() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const { data, isLoading } = useAdminTransactions({
    page,
    limit: 10,
    search: search || undefined,
    status: status || undefined
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-success text-white">{t('transactions.paid')}</Badge>;
      case 'pending':
        return <Badge variant="secondary">{t('transactions.pending')}</Badge>;
      case 'partial':
        return <Badge className="bg-warning text-white">{t('transactions.partial')}</Badge>;
      case 'overdue':
        return <Badge variant="destructive">{t('transactions.overdue')}</Badge>;
      case 'cancelled':
        return <Badge variant="outline">{t('transactions.cancelled')}</Badge>;
      case 'draft':
        return <Badge variant="outline">{t('transactions.draft')}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount / 100);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t('transactions.title')}</h1>
        <div className="flex gap-4">
          <Select value={status} onValueChange={(value) => {
            setStatus(value);
            setPage(1);
          }}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            placeholder={t('common.search')}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-64"
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="h-96 bg-background-elevated animate-pulse" />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('transactions.invoiceNumber')}</TableHead>
                    <TableHead>{t('transactions.clinic')}</TableHead>
                    <TableHead>{t('transactions.patient')}</TableHead>
                    <TableHead>{t('transactions.amount')}</TableHead>
                    <TableHead>{t('transactions.status')}</TableHead>
                    <TableHead>{t('transactions.date')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.data.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium font-mono">
                        {transaction.invoiceNumber}
                      </TableCell>
                      <TableCell>{transaction.organizationName}</TableCell>
                      <TableCell>{transaction.patientName}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">
                            {formatCurrency(transaction.totalAmount)}
                          </span>
                          {transaction.paidAmount > 0 && transaction.paidAmount < transaction.totalAmount && (
                            <span className="text-xs text-text-secondary">
                              Paid: {formatCurrency(transaction.paidAmount)}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                      <TableCell>
                        {format(new Date(transaction.createdAt), 'MMM d, yyyy')}
                      </TableCell>
                    </TableRow>
                  ))}
                  {(!data?.data || data.data.length === 0) && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-text-secondary">
                        {t('common.noData')}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              {data?.meta && (
                <div className="p-4 border-t border-border">
                  <Pagination
                    page={page}
                    totalPages={data.meta.totalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
