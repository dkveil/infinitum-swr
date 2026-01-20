import useSWRInfinite from "swr/infinite";
import type { PageDataResponse } from "@/app/api/route";

const fetcher = (url: string): Promise<PageDataResponse> => fetch(url).then((res) => res.json());

type UseItemsProps = {
  pageSize: number;
};

export function useItems({ pageSize = 50 }: UseItemsProps) {
  const getKey = (index: number, previousData: PageDataResponse | undefined) => {
    if (previousData && !previousData.items.length) return null;

    if(index === 0) return `/api?cursor=0&pageSize=${pageSize}`;

    return `/api?cursor=${previousData?.nextCursor}&pageSize=${pageSize}`;
  };

  const { data, size, setSize, isLoading, isValidating } = useSWRInfinite(
    getKey,
    fetcher,
    {
      revalidateFirstPage: false, // we don't want to revalidate the first page, it's the initial data
      parallel: false, // we don't want to fetch pages in parallel, only sequentially
    }
  );

  const items = data ? data.flatMap((page) => page.items) : [];
  const isReachingEnd = data?.[data.length - 1]?.nextCursor === null;

  return { items, size, setSize, isLoading, isValidating, isReachingEnd };
}