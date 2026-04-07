import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { communities, userCommunities } from "@/app/lib/data";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get communities user hasn't joined yet
  const joinedCommunityIds = userCommunities
    .filter(uc => uc.userId === userId)
    .map(uc => uc.communityId);

  const availableCommunities = communities.filter(c => !joinedCommunityIds.includes(c.id));

  return NextResponse.json({ items: availableCommunities });
}