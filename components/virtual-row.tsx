import { memo } from "react";
import type { Item } from "@/types/global";

type VirtualRowProps = {
  item: Item;
  style: React.CSSProperties;
};

export default memo(
  function VirtualRow({ item, style }: VirtualRowProps) {
    return (
      <div
        style={{
          ...style,
          borderBottom: "1px solid #ccc",
          padding: "10px",
          boxSizing: "border-box",
        }}
        className="flex flex-col"
      >
        <div className="font-bold text-sm">
          #{item.id} - {item.name}
        </div>
        <div className="text-xs text-gray-500 truncate">
          H: {item.height}px | {item.description}
        </div>
      </div>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.item === nextProps.item &&
      prevProps.style.transform === nextProps.style.transform
    );
  },
);
