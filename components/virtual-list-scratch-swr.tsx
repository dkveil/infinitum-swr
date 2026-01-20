"use client";

import { useRef, useState } from "react";
import { useItems } from "@/hooks/use-items";
import VirtualRow from "./virtual-row";

const ITEM_HEIGHT = 60;
const CONTAINER_HEIGHT = 600;

export default function VirtualListScratchSWR() {
  const { items, setSize, isValidating, isReachingEnd } = useItems({
    pageSize: 50,
  });
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalHeight = items.length * ITEM_HEIGHT;

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);

    const { scrollHeight, clientHeight } = e.currentTarget;

    if (
      scrollHeight - scrollTop - clientHeight < 500 &&
      !isValidating &&
      !isReachingEnd
    ) {
      setSize((prev) => prev + 1);
    }
  };

  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT);
  const endIndex = Math.min(
    items.length - 1,
    startIndex + Math.ceil(CONTAINER_HEIGHT / ITEM_HEIGHT) + 3,
  );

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
          transform: `translateY(${i * ITEM_HEIGHT}px)`,
          height: `${ITEM_HEIGHT}px`,
        }}
      />,
    );
  }

  return (
    <div
      className="overflow-y-auto relative border-2 border-solid border-black"
      onScroll={onScroll}
      ref={containerRef}
      style={{
        height: `${CONTAINER_HEIGHT}px`,
      }}
    >
      <div style={{ height: `${totalHeight}px` }} />

      {visibleItems}

      {isValidating && (
        <div className="fixed bottom-2.5 right-2.5 bg-yellow-400 text-black">
          Super mega loader...
        </div>
      )}
    </div>
  );
}
