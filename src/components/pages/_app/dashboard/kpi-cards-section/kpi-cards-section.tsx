import { useTranslation } from 'react-i18next';
import { Users, Buildings, UserCircle, TrendUp, TrendDown } from '@phosphor-icons/react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAdminStats } from '@/api/admin';
import { cn } from '@/lib/utils';

export function KpiCardsSection() {
  const { t } = useTranslation();
  const { data: stats, isLoading } = useAdminStats();

  const cards = [
    {
      title: t('dashboard.totalUsers'),
      value: stats?.totalUsers.count ?? 0,
      change: stats?.totalUsers.changePercent ?? 0,
      icon: Users
    },
    {
      title: t('dashboard.totalClinics'),
      value: stats?.totalOrganizations.count ?? 0,
      change: stats?.totalOrganizations.changePercent ?? 0,
      icon: Buildings
    },
    {
      title: t('dashboard.totalPatients'),
      value: stats?.totalPatients.count ?? 0,
      change: stats?.totalPatients.changePercent ?? 0,
      icon: UserCircle
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const isPositive = card.change >= 0;
        const TrendIcon = isPositive ? TrendUp : TrendDown;

        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-text-secondary">
                {card.title}
              </CardTitle>
              <Icon size={20} className="text-text-tertiary" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="h-8 w-20 bg-background-elevated animate-pulse rounded" />
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{card.value.toLocaleString()}</span>
                  <span
                    className={cn(
                      'flex items-center gap-1 text-xs font-medium',
                      isPositive ? 'text-success' : 'text-error'
                    )}
                  >
                    <TrendIcon size={14} />
                    {Math.abs(card.change)}%
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
