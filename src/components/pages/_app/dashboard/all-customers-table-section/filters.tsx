import { FunnelSimpleIcon, MagnifyingGlassIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useBreakpoint } from '@/hooks/common';
import type { AllCustomersTableHook } from '@/hooks/pages/_app/dashboard/all-customers-table';

interface AllCustomersTableFiltersProps {
  allCustomersTable: AllCustomersTableHook;
}

export function AllCustomersTableFilters(props: AllCustomersTableFiltersProps) {
  const { t } = useTranslation();
  const { isMobile } = useBreakpoint();
  const table = props.allCustomersTable;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    table.handleSearchChange(e.target.value);
  };

  if (isMobile) {
    return (
      <div className="flex items-center gap-2">
        <Input
          value={table.searchTerm}
          onChange={handleSearchChange}
          prefixIcon={
            <MagnifyingGlassIcon
              className="size-4 text-text-secondary"
              weight="regular"
            />
          }
          placeholder={t('dashboard.superAdmin.usersTable.searchPlaceholder' as never)}
          className="flex-1 h-9 text-sm"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-wrap gap-3">
        <Input
          value={table.searchTerm}
          onChange={handleSearchChange}
          prefixIcon={
            <MagnifyingGlassIcon
              className="size-4 text-text-secondary"
              weight="regular"
            />
          }
          placeholder={t('dashboard.superAdmin.usersTable.searchPlaceholder' as never)}
          className="flex-1 min-w-64 max-w-xl"
        />
      </div>
      <Button
        variant="outline"
        className="whitespace-nowrap h-10"
        prefixIcon={FunnelSimpleIcon}
        prefixIconProps={{ className: 'size-4', weight: 'bold' }}
        disabled={!table.filtersAreActive}
        onClick={table.handleResetFilters}
      >
        {t('dashboard.superAdmin.usersTable.resetFilters' as never)}
      </Button>
    </div>
  );
}
