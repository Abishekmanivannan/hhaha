import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { groups, userGroups, userCommunities } from "@/app/lib/data";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get groups from communities user is member of, but hasn't joined yet
  const joinedCommunityIds = userCommunities
    .filter(uc => uc.userId === userId)
    .map(uc => uc.communityId);

  const joinedGroupIds = userGroups
    .filter(ug => ug.userId === userId)
    .map(ug => ug.groupId);

  const availableGroups = groups.filter(g =>
    joinedCommunityIds.includes(g.communityId) && !joinedGroupIds.includes(g.id)
  );

  return NextResponse.json({ items: availableGroups });
}