export type UserGrowthPeriod = "weekly" | "monthly";

export const DEFAULT_PERIOD: UserGrowthPeriod = "weekly";

export const PERIOD_OPTIONS: { value: UserGrowthPeriod; labelKey: string }[] = [
  { value: "weekly", labelKey: "dashboard.weekly" },
  { value: "monthly", labelKey: "dashboard.monthly" },
];
