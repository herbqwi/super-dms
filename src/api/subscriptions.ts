export const subscriptionsKeys = {
  all: ["subscriptions"] as const,
};

export const subscriptions = {
  useListSubscriptions: (
    _organizationId?: string,
    _options?: {
      enabled?: boolean;
      refetchInterval?: number | false;
      staleTime?: number;
      gcTime?: number;
    },
  ) => ({
    data: [] as Array<{ status?: string; stripeSubscriptionId?: string }>,
    dataUpdatedAt: Date.now(),
  }),
};
