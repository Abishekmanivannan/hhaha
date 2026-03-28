import { NextResponse } from "next/server";
import { groups } from "@/app/lib/data";

export async function GET(request: Request, { params }: { params: Promise<{ communityId: string }> }) {
  const { communityId } = await params;
  const result = groups.filter((g) => g.communityId === communityId);
  return NextResponse.json({ items: result });
}
