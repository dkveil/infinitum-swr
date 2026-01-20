import { NextResponse } from "next/server";
import type { Item } from "@/types/global";

const ITEMS_LENGTH = 10000;
const DEFAULT_PAGE_SIZE = 50;
const DEFAULT_CURSOR = 0;

const ITEMS = Array.from({ length: ITEMS_LENGTH }, (_, index) => ({
  id: crypto.randomUUID(),
  name: `Item ${index}`,
  description: `Description of super duper item ${index}`,
  height: 50 + Math.floor(Math.random() * 100) + 1,
}));

export type PageDataResponse = {
  items: Item[];
  nextCursor: number;
}

export async function GET(request: Request): Promise<NextResponse<PageDataResponse>> {
  const { searchParams } = new URL(request.url);
  const cursor = parseInt(searchParams.get("cursor") ?? DEFAULT_CURSOR.toString(), 10);
  const pageSize = parseInt(searchParams.get("pageSize") ?? DEFAULT_PAGE_SIZE.toString(), 10);

  await new Promise((resolve) => setTimeout(resolve, 500));

  const items = ITEMS.slice(cursor, cursor + pageSize);
  const nextCursor = cursor + pageSize;

  return NextResponse.json({ items, nextCursor });
}