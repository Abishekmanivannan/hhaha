import { NextResponse } from "next/server";
import { groupChats } from "@/app/lib/data";

export async function GET(request: Request, { params }: { params: Promise<{ groupId: string }> }) {
  const { groupId } = await params;
  return NextResponse.json({ messages: groupChats[groupId] || [] });
}

export async function POST(request: Request, { params }: { params: Promise<{ groupId: string }> }) {
  const { groupId } = await params;
  const body = await request.json();
  const text = body.text?.trim();
  if (!text) return NextResponse.json({ error: "Message text required" }, { status: 400 });

  const message = {
    id: `${groupId}-${Date.now()}`,
    user: "Anonymous",
    text,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };

  if (!groupChats[groupId]) groupChats[groupId] = [];
  groupChats[groupId].push(message);
  return NextResponse.json({ message: "Sent", item: message });
}
