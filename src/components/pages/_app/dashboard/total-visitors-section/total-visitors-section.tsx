import { useCallback, useState } from 'react';

import type { UserChartPeriod } from '@/api/super-admin/types';

import { DEFAULT_PERIOD } from './constants';
import { SectionContent } from './section-content';
import { SectionHeader } from './section-header';
import { Card } from '@/components/ui/card';

export function TotalVisitorsSection() {
  const [period, setPeriod] = useState<UserChartPeriod>(DEFAULT_PERIOD);
  const handlePeriodChange = useCallback((newPeriod: UserChartPeriod) => {
    setPeriod(newPeriod);
  }, []);
  return (
    <Card className="py-2 md:py-6 gap-0.5 md:gap-4">
      <SectionHeader period={period} onPeriodChange={handlePeriodChange} />
      <SectionContent period={period} />
    </Card>
  );
}
