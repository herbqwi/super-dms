import { useMemo } from 'react';

import { useUserGrowth } from '@/api/admin';
import { ChartLineIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import type { UserGrowthPeriod } from './constants';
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
import { useDirection } from '@/hooks/common';

interface SectionContentProps {
  period: UserGrowthPeriod;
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
  const isRTL = direction === 'rtl';
  const period = props.period;

  const { data: growthData } = useUserGrowth(period);

  const numberFormatter = useMemo(
    () =>
      new Intl.NumberFormat(i18n.language, {
        maximumFractionDigits: 0
      }),
    [i18n.language]
  );

  const compactNumberFormatter = useMemo(
    () =>
      new Intl.NumberFormat(i18n.language, {
        notation: 'compact',
        maximumFractionDigits: 1
      }),
    [i18n.language]
  );

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(i18n.language, {
        month: 'short',
        day: 'numeric'
      }),
    [i18n.language]
  );

  const chartData = useMemo(() => {
    if (!growthData?.data) return [];
    const data = growthData.data.map((item) => {
      const dateMatch = item.label.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      let formattedLabel = item.label;
      if (dateMatch) {
        try {
          const date = new Date(item.label);
          formattedLabel = dateFormatter.format(date);
        } catch {
          void 0;
        }
      }
      return {
        label: formattedLabel,
        count: item.count
      };
    });
    return isRTL ? [...data].reverse() : data;
  }, [growthData?.data, dateFormatter, isRTL]);

  if (!growthData?.data || chartData.length === 0) {
    const emptyMessageKey =
      period === 'weekly'
        ? 'dashboard.noDataWeekly'
        : 'dashboard.noDataMonthly';

    return (
      <CardContent className="mt-2 md:mt-4 flex w-full flex-col items-center justify-center gap-4 p-0">
        <Empty className="h-[140px] md:h-[280px] border-0">
          <EmptyHeader className="text-center">
            <EmptyMedia variant="icon" className="mx-auto mb-2">
              <ChartLineIcon className="size-5 md:size-5" weight="duotone" />
            </EmptyMedia>
            <EmptyTitle className="text-base md:text-base">
              {t('dashboard.noDataTitle')}
            </EmptyTitle>
            <EmptyDescription className="text-sm md:text-sm">
              {t(emptyMessageKey)}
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
        className="aspect-auto h-[140px] md:h-[280px] w-full"
        dir="ltr"
      >
        <AreaChart
          accessibilityLayer
          data={chartData}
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
            tickMargin={8}
            tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
            tickFormatter={(value) => compactNumberFormatter.format(value)}
            width={60}
            orientation={isRTL ? 'right' : 'left'}
          />
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                indicator="dot"
                formatter={(value) => numberFormatter.format(value as number)}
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
