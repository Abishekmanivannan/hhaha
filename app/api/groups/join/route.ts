import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { groups, userGroups, userCommunities } from "@/app/lib/data";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await request.json();
  if (!id) {
    return NextResponse.json({ error: "Group id required" }, { status: 400 });
  }

  const group = groups.find(g => g.id === id);
  if (!group) {
    return NextResponse.json({ error: "Group not found" }, { status: 404 });
  }

  // Check if user is member of the community
  const isCommunityMember = userCommunities.some(uc => uc.userId === userId && uc.communityId === group.communityId);
  if (!isCommunityMember) {
    return NextResponse.json({ error: "Must be a member of the community first" }, { status: 403 });
  }

  // Check if already joined
  const existingMembership = userGroups.find(ug => ug.userId === userId && ug.groupId === id);
  if (existingMembership) {
    return NextResponse.json({ message: "Already a member" });
  }

  // Add membership
  userGroups.push({
    userId,
    groupId: id,
    joinedAt: new Date(),
    role: 'member'
  });

  return NextResponse.json({ message: `Joined group ${group.name}` });
}
