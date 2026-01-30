import { useMemo } from 'react';

import { superAdmin } from '@/api/super-admin';
import type { UserChartPeriod } from '@/api/super-admin/types';
import { ChartLineIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import { CardContent } from '@/components/ui/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from '@/components/ui/chart';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { useBreakpoint } from '@/hooks/common';
import { useDirection } from '@/hooks/common/use-direction';

interface SectionContentProps {
  period: UserChartPeriod;
}

const CHART_CONFIG: ChartConfig = {
  count: {
    label: 'Users',
    color: 'var(--primary)'
  }
};

const GRADIENT_ID = 'userGrowthGradient';

export function SectionContent(props: SectionContentProps) {
  const { t, i18n } = useTranslation();
  const direction = useDirection();
  const { isMobile } = useBreakpoint();
  const isRTL = direction === 'rtl';
  const period = props.period;

  const { data: chartData, isLoading } = superAdmin.useGetUserChart(period);

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(i18n.language, {
        month: 'short',
        day: 'numeric'
      }),
    [i18n.language]
  );

  const processedChartData = useMemo(() => {
    if (!chartData?.data) return [];
    const data = chartData.data.map((item) => {
      const dateMatch = item.label.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      let formattedLabel = item.label;
      if (dateMatch) {
        try {
          const date = new Date(item.label);
          formattedLabel = dateFormatter.format(date);
        } catch {
          // Keep original label if parsing fails
        }
      }
      return {
        label: formattedLabel,
        count: item.count
      };
    });
    return isRTL ? [...data].reverse() : data;
  }, [chartData?.data, dateFormatter, isRTL]);

  if (isLoading) {
    return (
      <CardContent className="mt-2 md:mt-4 flex w-full flex-col items-center justify-center gap-4 p-0">
        <div className="flex h-[200px] md:h-[280px] items-center justify-center text-sm md:text-sm text-text-tertiary">
          {t('common.loading' as never)}
        </div>
      </CardContent>
    );
  }

  if (!chartData?.data || processedChartData.length === 0) {
    return (
      <CardContent className="mt-2 md:mt-4 flex w-full flex-col items-center justify-center gap-4 p-0">
        <Empty className="h-[200px] md:h-[280px] border-0">
          <EmptyHeader className="text-center">
            <EmptyMedia variant="icon" className="mx-auto mb-2">
              <ChartLineIcon className="size-5 md:size-5" weight="duotone" />
            </EmptyMedia>
            <EmptyTitle className="text-base md:text-base">
              {t('dashboard.superAdmin.userGrowth.noDataTitle' as never)}
            </EmptyTitle>
            <EmptyDescription className="text-sm md:text-sm">
              {t('dashboard.superAdmin.userGrowth.noDataDescription' as never)}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </CardContent>
    );
  }

  return (
    <CardContent className="mt-2 md:mt-4 flex w-full flex-col gap-4 p-0 px-0 md:px-2">
      <ChartContainer
        config={CHART_CONFIG}
        className="aspect-auto h-[200px] md:h-[280px] w-full"
        dir="ltr"
      >
        <AreaChart
          accessibilityLayer
          data={processedChartData}
          margin={{ left: 8, right: 8, top: 12, bottom: 0 }}
        >
          <defs>
            <linearGradient id={GRADIENT_ID} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--color-count)"
                stopOpacity={0.8}
              />
              <stop
                offset="95%"
                stopColor="var(--color-count)"
                stopOpacity={0.1}
              />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
            interval="preserveStartEnd"
            reversed={isRTL}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={isMobile ? 4 : 8}
            tick={{ fontSize: isMobile ? 9 : 11, fill: 'var(--text-tertiary)' }}
            width={isMobile ? 35 : 50}
            orientation={isRTL ? 'right' : 'left'}
          />
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                indicator="dot"
                formatter={(value) =>
                  `${(value as number).toLocaleString()} ${t('dashboard.superAdmin.userGrowth.users' as never)}`
                }
              />
            }
          />
          <Area
            dataKey="count"
            type="natural"
            stroke="var(--color-count)"
            strokeWidth={2}
            fill={`url(#${GRADIENT_ID})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ChartContainer>
    </CardContent>
  );
}
