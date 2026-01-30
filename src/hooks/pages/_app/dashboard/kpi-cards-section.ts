import { useMemo } from 'react';

import { superAdmin } from '@/api/super-admin';
import {
  CurrencyCircleDollarIcon,
  UsersIcon,
  ClockIcon,
  UserCircleIcon
} from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

import type { KpiCardProps } from '@/components/pages/_app/dashboard/kpi-cards-section/kpi-card/kpi-card';
import { formatCurrency } from '@/utils/common';

export function useKpiCardsSection() {
  const { t } = useTranslation();
  const statsQuery = superAdmin.useGetStats();
  const stats = statsQuery.data;

  const kpiCards = useMemo<
    Array<
      Omit<KpiCardProps, 'title' | 'description'> & {
        titleKey: string;
        descriptionKey: string;
      }
    >
  >(() => {
    if (!stats) {
      return [
        {
          titleKey: 'dashboard.superAdmin.totalUsers.title',
          descriptionKey: 'dashboard.superAdmin.totalUsers.description',
          value: '0',
          icon: UsersIcon,
          change: { value: '0', type: 'increase' as const }
        },
        {
          titleKey: 'dashboard.superAdmin.freeTrialUsers.title',
          descriptionKey: 'dashboard.superAdmin.freeTrialUsers.description',
          value: '0',
          icon: ClockIcon,
          change: { value: '0', type: 'increase' as const }
        },
        {
          titleKey: 'dashboard.superAdmin.totalPatients.title',
          descriptionKey: 'dashboard.superAdmin.totalPatients.description',
          value: '0',
          icon: UserCircleIcon,
          change: { value: '0', type: 'increase' as const }
        },
        {
          titleKey: 'dashboard.superAdmin.totalCash.title',
          descriptionKey: 'dashboard.superAdmin.totalCash.description',
          value: '₪0.00',
          icon: CurrencyCircleDollarIcon,
          change: { value: '0', type: 'increase' as const }
        }
      ];
    }

    return [
      {
        titleKey: 'dashboard.superAdmin.totalUsers.title',
        descriptionKey: 'dashboard.superAdmin.totalUsers.description',
        value: stats.totalUsers.toLocaleString(),
        icon: UsersIcon,
        change: {
          value: stats.totalUsers.toString(),
          type: 'increase'
        }
      },
      {
        titleKey: 'dashboard.superAdmin.freeTrialUsers.title',
        descriptionKey: 'dashboard.superAdmin.freeTrialUsers.description',
        value: stats.freeTrialUsers.toLocaleString(),
        icon: ClockIcon,
        change: {
          value: stats.freeTrialUsers.toString(),
          type: stats.freeTrialUsers > 0 ? 'increase' : 'decrease'
        }
      },
      {
        titleKey: 'dashboard.superAdmin.totalPatients.title',
        descriptionKey: 'dashboard.superAdmin.totalPatients.description',
        value: stats.totalPatients.toLocaleString(),
        icon: UserCircleIcon,
        change: {
          value: stats.totalPatients.toString(),
          type: 'increase'
        }
      },
      {
        titleKey: 'dashboard.superAdmin.totalCash.title',
        descriptionKey: 'dashboard.superAdmin.totalCash.description',
        value: formatCurrency(stats.totalCashManaged),
        icon: CurrencyCircleDollarIcon,
        change: {
          value: formatCurrency(stats.totalCashManaged),
          type: 'increase'
        }
      }
    ];
  }, [stats]);

  return {
    kpiCards,
    isLoading: statsQuery.isLoading,
    t
  };
}
