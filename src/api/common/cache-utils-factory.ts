import type { QueryClient } from "@tanstack/react-query";

export interface OptimisticContext<TDetail, TList> {
  previousDetail: TDetail | undefined;
  previousLists: Map<string, TList>;
}

export interface PaginatedListResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface CacheUtilsConfig<TListItem> {
  keys: {
    all: readonly unknown[];
    lists: () => readonly unknown[];
    detail: (id: string) => readonly unknown[];
  };
  getItemId?: (item: TListItem) => string;
  additionalInvalidations?: (queryClient: QueryClient) => void;
}

function saveAllQueries<T>(
  queryClient: QueryClient,
  queryKey: readonly unknown[],
): Map<string, T> {
  const allQueries = queryClient.getQueriesData<T>({ queryKey });
  return new Map(
    allQueries
      .filter(([, data]) => data !== undefined)
      .map(([key, data]) => [JSON.stringify(key), data as T]),
  );
}

function restoreAllQueries<T>(
  queryClient: QueryClient,
  previousQueries: Map<string, T>,
): void {
  for (const [keyStr, data] of previousQueries) {
    const key = JSON.parse(keyStr) as readonly unknown[];
    queryClient.setQueryData(key, data);
  }
}

export function createCacheUtils<
  TDetail,
  TList extends PaginatedListResponse<TListItem>,
  TUpdate,
  TListItem,
>(config: CacheUtilsConfig<TListItem>) {
  const {
    keys,
    getItemId = (item: TListItem) => (item as { id: string }).id,
    additionalInvalidations,
  } = config;

  async function onMutateUpdate(
    queryClient: QueryClient,
    id: string,
    updates: Partial<TUpdate>,
  ): Promise<OptimisticContext<TDetail, TList>> {
    await queryClient.cancelQueries({ queryKey: keys.detail(id) });
    await queryClient.cancelQueries({ queryKey: keys.lists(), exact: false });

    const previousDetail = queryClient.getQueryData<TDetail>(keys.detail(id));
    const previousLists = saveAllQueries<TList>(queryClient, keys.lists());

    if (previousDetail) {
      queryClient.setQueryData<TDetail>(keys.detail(id), {
        ...previousDetail,
        ...updates,
        updatedAt: new Date().toISOString(),
      } as TDetail);
    }

    queryClient.setQueriesData<TList>({ queryKey: keys.lists() }, (old) => {
      if (!old) return old;
      return {
        ...old,
        data: old.data.map((item) =>
          getItemId(item) === id
            ? { ...item, ...updates, updatedAt: new Date().toISOString() }
            : item,
        ),
      } as TList;
    });

    return { previousDetail, previousLists };
  }

  async function onMutateDelete(
    queryClient: QueryClient,
    id: string,
  ): Promise<OptimisticContext<TDetail, TList>> {
    await queryClient.cancelQueries({ queryKey: keys.detail(id) });
    await queryClient.cancelQueries({ queryKey: keys.lists(), exact: false });

    const previousDetail = queryClient.getQueryData<TDetail>(keys.detail(id));
    const previousLists = saveAllQueries<TList>(queryClient, keys.lists());

    queryClient.setQueriesData<TList>({ queryKey: keys.lists() }, (old) => {
      if (!old) return old;
      return {
        ...old,
        data: old.data.filter((item) => getItemId(item) !== id),
        meta: { ...old.meta, total: Math.max(0, old.meta.total - 1) },
      } as TList;
    });

    queryClient.removeQueries({ queryKey: keys.detail(id) });

    return { previousDetail, previousLists };
  }

  function onError(
    queryClient: QueryClient,
    id: string | undefined,
    context: OptimisticContext<TDetail, TList> | undefined,
  ): void {
    if (context?.previousDetail && id) {
      queryClient.setQueryData(keys.detail(id), context.previousDetail);
    }
    if (context?.previousLists) {
      restoreAllQueries(queryClient, context.previousLists);
    }
  }

  function onSettled(queryClient: QueryClient, id?: string): void {
    queryClient.invalidateQueries({ queryKey: keys.all });
    if (id) {
      queryClient.invalidateQueries({ queryKey: keys.detail(id) });
    }
    additionalInvalidations?.(queryClient);
  }

  return {
    onMutateUpdate,
    onMutateDelete,
    onError,
    onSettled,
  };
}
