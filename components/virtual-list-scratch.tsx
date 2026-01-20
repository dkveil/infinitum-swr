"use client";

import { useRef, useState } from "react";
import { useItems } from "@/hooks/use-items";
import type { Item } from "@/types/global";

const ITEM_HEIGHT = 60;
const CONTAINER_HEIGHT = 600;

export default function VirtualListScratch() {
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

    visibleItems.push(<ListItem key={item.id} item={item} index={i} />);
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

function ListItem({
  item,
  index,
}: {
  item: Item;
  index: number;
}): React.ReactNode {
  return (
    <div
      key={item.id}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: `${ITEM_HEIGHT}px`,
        transform: `translateY(${index * ITEM_HEIGHT}px)`,
        borderBottom: "1px solid #ccc",
        padding: "10px",
      }}
    >
      <strong>{item.name}</strong> - {item.id}
    </div>
  );
}
