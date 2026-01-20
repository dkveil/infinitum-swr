"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Item } from "@/types/global";

type UseInifniteScrollRawProps = {
  pageSize: number;
};

export function useInifniteScrollRaw({ pageSize = 50 }: UseInifniteScrollRawProps) {
  const [items, setItems] = useState<Item[]>([]);
  const [isEnd, setIsEnd] = useState(false);

  const nextCursorRef = useRef<number | null>(0);
  const isFetching = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const loadMore = useCallback(async () => {
    if(isFetching.current || nextCursorRef.current === null) return;

    isFetching.current = true;
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const res = await fetch(`/api?cursor=${nextCursorRef.current ?? 0}&pageSize=${pageSize}`, {
        signal: controller.signal,
      });
      
      if(!res.ok) throw new Error("Failed to fetch data");
      
      const data = await res.json();
      
      if(controller.signal.aborted) return;

      setItems((prev) => [...prev, ...data.items]);

      if(data.nextCursor === null) {
        nextCursorRef.current = null;
        setIsEnd(true);
      } else {
        nextCursorRef.current = data.nextCursor;
      }
    } catch (err: unknown) {
      if(err instanceof Error && err.name === "AbortError") return;
    } finally {
      if(abortControllerRef.current === controller) {
        isFetching.current = false;
        abortControllerRef.current = null;
      }
    }
  },[pageSize]);

  useEffect(() => {
    loadMore();
  }, [loadMore]);

  return { items, loadMore, isEnd };
}
