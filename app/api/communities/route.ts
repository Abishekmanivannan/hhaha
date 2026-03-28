import { NextResponse } from "next/server";
import { communities } from "@/app/lib/data";

export async function GET() {
  return NextResponse.json({ items: communities });
}

export async function POST(request: Request) {
  const { name, description } = await request.json();
  const newItem = { id: `comm-${Date.now()}`, name, description, groups: [] };
  communities.push(newItem);
  return NextResponse.json({ message: "Community created", item: newItem });
}

export async function PUT(request: Request) {
  return NextResponse.json({ message: "Not supported" });
}

export async function DELETE(request: Request) {
  return NextResponse.json({ message: "Not supported" });
}
