import type { UserChartPeriod } from '@/api/super-admin/types';
import { useTranslation } from 'react-i18next';

import { CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

interface SectionHeaderProps {
  period: UserChartPeriod;
  onPeriodChange: (period: UserChartPeriod) => void;
}

export function SectionHeader(props: SectionHeaderProps) {
  const { t } = useTranslation();
  const period = props.period;
  const onPeriodChange = props.onPeriodChange;

  return (
    <CardHeader className="flex flex-row items-center justify-between pb-2 md:pb-0 px-3 md:px-6">
      <CardTitle className="text-base md:text-lg font-semibold">
        {t('dashboard.superAdmin.userGrowth.title' as never)}
      </CardTitle>
      <Select
        value={period}
        onValueChange={(value: UserChartPeriod) => onPeriodChange(value)}
      >
        <SelectTrigger className="w-[100px] md:w-[120px] h-8 text-xs md:text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="weekly">
            {t('dashboard.superAdmin.userGrowth.weekly' as never)}
          </SelectItem>
          <SelectItem value="monthly">
            {t('dashboard.superAdmin.userGrowth.monthly' as never)}
          </SelectItem>
        </SelectContent>
      </Select>
    </CardHeader>
  );
}
