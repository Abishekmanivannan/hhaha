import { NextResponse } from "next/server";
import { groups } from "@/app/lib/data";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const communityId = url.searchParams.get("communityId");
  if (communityId) {
    return NextResponse.json({ items: groups.filter((g) => g.communityId === communityId) });
  }
  return NextResponse.json({ items: groups });
}

export async function POST(request: Request) {
  const { name, topic, communityId } = await request.json();
  const newItem = { id: `grp-${Date.now()}`, communityId: communityId || "", name, topic };
  groups.push(newItem);
  return NextResponse.json({ message: "Group created", item: newItem });
}

export async function PUT(request: Request) {
  return NextResponse.json({ message: "Not supported" });
}

export async function DELETE(request: Request) {
  return NextResponse.json({ message: "Not supported" });
}
