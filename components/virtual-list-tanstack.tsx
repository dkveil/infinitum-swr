"use client";

import { useVirtualizer } from "@tanstack/react-virtual";
import { useEffect, useRef } from "react";
import { useItems } from "@/hooks/use-items";
import VirtualRow from "./virtual-row";

const CONTAINER_HEIGHT = 600;
const LOAD_OFFSET = 5;

export default function VirtualListTanstack() {
  const parentRef = useRef<HTMLDivElement>(null);

  const { items, isLoading, size, setSize, isReachingEnd, isValidating } =
    useItems({
      pageSize: 50,
    });

  const rowVirtualizer = useVirtualizer({
    count: items.length + (isReachingEnd ? 0 : 1),
    getScrollElement: () => parentRef.current,
    estimateSize: () => 85,
    overscan: 5,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();
  const lastVirtualItemIndex = virtualItems[virtualItems.length - 1]?.index;

  useEffect(() => {
    if (!lastVirtualItemIndex) {
      return;
    }

    if (
      lastVirtualItemIndex >= items.length - 1 - LOAD_OFFSET &&
      !isReachingEnd &&
      !isLoading &&
      !isValidating
    ) {
      setSize(size + 1);
    }
  }, [
    items.length,
    isReachingEnd,
    isLoading,
    isValidating,
    size,
    setSize,
    lastVirtualItemIndex,
  ]);

  return (
    <div
      ref={parentRef}
      className="overflow-y-auto relative border-2 border-solid border-black"
      style={{ height: `${CONTAINER_HEIGHT}px` }}
    >
      <div
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          width: "100%",
          position: "relative",
        }}
      >
        {virtualItems.map((virtualItem) => {
          const isLoaderRow = virtualItem.index > items.length - 1;
          const item = items[virtualItem.index];

          return (
            <div
              key={virtualItem.key}
              data-index={virtualItem.index}
              ref={rowVirtualizer.measureElement}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${virtualItem.start}px)`,
              }}
            >
              {isLoaderRow ? (
                <div className="flex items-center justify-center p-4 h-[50px]">
                  Loading more...
                </div>
              ) : (
                <VirtualRow item={item} style={{}} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
