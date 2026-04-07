import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { groupChats, userGroups, users } from "@/app/lib/data";

export async function GET(request: Request, { params }: { params: Promise<{ groupId: string }> }) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { groupId } = await params;

  // Check if user is member of the group
  const isGroupMember = userGroups.some(ug => ug.userId === userId && ug.groupId === groupId);
  if (!isGroupMember) {
    return NextResponse.json({ error: "Not a member of this group" }, { status: 403 });
  }

  return NextResponse.json({ messages: groupChats[groupId] || [] });
}

export async function POST(request: Request, { params }: { params: Promise<{ groupId: string }> }) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { groupId } = await params;

  // Check if user is member of the group
  const isGroupMember = userGroups.some(ug => ug.userId === userId && ug.groupId === groupId);
  if (!isGroupMember) {
    return NextResponse.json({ error: "Not a member of this group" }, { status: 403 });
  }

  const body = await request.json();
  const text = body.text?.trim();
  if (!text) return NextResponse.json({ error: "Message text required" }, { status: 400 });

  const user = users.find(u => u.id === userId);
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const message = {
    id: `${groupId}-${Date.now()}`,
    userId,
    userName: user.fullName,
    text,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    timestamp: new Date(),
  };

  if (!groupChats[groupId]) groupChats[groupId] = [];
  groupChats[groupId].push(message);
  return NextResponse.json({ message: "Sent", item: message });
}
