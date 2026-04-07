import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { groupChats, userGroups, groups } from "@/app/lib/data";

type InboxMessage = {
  id: string;
  userId: string;
  userName: string;
  text: string;
  time: string;
  timestamp: Date;
  groupId: string;
  groupName: string;
};

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get all groups the user is member of
  const userGroupIds = userGroups
    .filter(ug => ug.userId === userId)
    .map(ug => ug.groupId);

  // Collect recent messages from all user's groups
  const allMessages: InboxMessage[] = [];
  userGroupIds.forEach(groupId => {
    const messages = groupChats[groupId] || [];
    const group = groups.find(g => g.id === groupId);
    if (group) {
      messages.forEach(msg => {
        allMessages.push({
          ...msg,
          groupId,
          groupName: group.name
        });
      });
    }
  });

  // Sort by timestamp, most recent first
  allMessages.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  // Return recent messages (last 50)
  return NextResponse.json({ messages: allMessages.slice(0, 50) });
}