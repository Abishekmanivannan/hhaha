import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { id } = await request.json();
  if (!id) {
    return NextResponse.json({ message: "Community id required" }, { status: 400 });
  }
  return NextResponse.json({ message: `Joined community ${id}` });
}
