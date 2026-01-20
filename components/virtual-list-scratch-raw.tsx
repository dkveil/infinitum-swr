"use client";

import { useMemo, useRef, useState } from "react";
import { useInifniteScrollRaw } from "@/hooks/use-inifnite-scroll-raw";
import VirtualRow from "./virtual-row";

const CONTAINER_HEIGHT = 600;
const OVERSCAN = 3;

export default function VirtualListScratchRaw() {
  const { items, loadMore, isEnd } = useInifniteScrollRaw({ pageSize: 50 });
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { offsets, totalHeight } = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.offsets.push(acc.totalHeight);
        acc.totalHeight += item.height;
        return acc;
      },
      { offsets: [] as number[], totalHeight: 0 },
    );
  }, [items]);

  // binary search algorithm to find the start index
  // const findStartIndex = (offset: number) => {
  //   let low = 0;
  //   let high = offsets.length - 1;

  //   while (low <= high) {
  //     const mid = (low + high) >>> 1;
  //     if (offsets[mid] < offset) {
  //       low = mid + 1;
  //     } else if (offsets[mid] > offset) {
  //       high = mid - 1;
  //     } else {
  //       return mid;
  //     }
  //   }
  //   return Math.max(0, low - 1);
  // };

  const estimatedRowHeight = items.length > 0 ? totalHeight / items.length : 50;

  const findStartIndex = (currentScrollTop: number) => {
    let index = Math.floor(currentScrollTop / estimatedRowHeight);

    index = Math.max(0, Math.min(index, items.length - 1));

    while (index > 0 && offsets[index] > currentScrollTop) {
      index--;
    }

    while (
      index < items.length - 1 &&
      offsets[index] + items[index].height < currentScrollTop
    ) {
      index++;
    }

    return index;
  };

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, clientHeight, scrollHeight } = e.currentTarget;

    setScrollTop(scrollTop);

    if (scrollHeight - (scrollTop + clientHeight) < 200 && !isEnd) {
      loadMore();
    }
  };

  const startIndex = Math.max(0, findStartIndex(scrollTop) - OVERSCAN);
  let endIndex = startIndex;
  const maxOffset = scrollTop + CONTAINER_HEIGHT + OVERSCAN * 100;

  while (endIndex < items.length && offsets[endIndex] < maxOffset) {
    endIndex++;
  }

  const visibleItems = [];
  for (let i = startIndex; i <= endIndex; i++) {
    const item = items[i];
    if (!item) continue;

    visibleItems.push(
      <VirtualRow
        key={item.id}
        item={item}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          transform: `translateY(${offsets[i]}px)`,
          height: `${item.height}px`,
        }}
      />,
    );
  }

  return (
    <div
      ref={containerRef}
      onScroll={onScroll}
      style={{ height: `${CONTAINER_HEIGHT}px` }}
      className="overflow-y-auto relative border-2 border-solid border-black"
    >
      <div style={{ height: `${totalHeight}px` }} />

      {visibleItems}

      {!isEnd && (
        <div
          style={{
            position: "absolute",
            top: totalHeight,
            width: "100%",
            textAlign: "center",
            padding: "10px",
          }}
        >
          Loading more...
        </div>
      )}
    </div>
  );
}
