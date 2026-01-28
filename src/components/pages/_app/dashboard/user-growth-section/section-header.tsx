import { useTranslation } from 'react-i18next';

import type { UserGrowthPeriod } from './constants';
import { PERIOD_OPTIONS } from './constants';
import { CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

interface SectionHeaderProps {
  period: UserGrowthPeriod;
  onPeriodChange: (period: UserGrowthPeriod) => void;
}

export function SectionHeader(props: SectionHeaderProps) {
  const { t } = useTranslation();
  return (
    <CardHeader className="flex flex-row items-center justify-between gap-2 p-0 md:p-0">
      <CardTitle className="flex flex-col gap-y-0">
        <p className="text-text-primary text-base md:text-base font-semibold">
          {t('dashboard.userGrowth')}
        </p>
        <p className="text-text-tertiary text-xs md:text-sm font-normal hidden md:block">
          {t('dashboard.userGrowthSubtitle')}
        </p>
      </CardTitle>
      <Select
        value={props.period}
        onValueChange={(value) => props.onPeriodChange(value as UserGrowthPeriod)}
      >
        <SelectTrigger className="h-9 md:h-9 w-auto min-w-[90px] md:min-w-[120px] text-sm md:text-sm px-3 md:px-3">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PERIOD_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {t(option.labelKey)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </CardHeader>
  );
}
