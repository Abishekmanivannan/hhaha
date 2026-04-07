import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { groups, userGroups, communities, userCommunities } from "@/app/lib/data";

export async function GET(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const communityId = url.searchParams.get("communityId");

  // Get groups the user has joined
  const joinedGroupIds = userGroups
    .filter(ug => ug.userId === userId)
    .map(ug => ug.groupId);

  let filteredGroups = groups.filter(g => joinedGroupIds.includes(g.id));

  if (communityId) {
    // Check if user is member of the community
    const isCommunityMember = userCommunities.some(uc => uc.userId === userId && uc.communityId === communityId);
    if (!isCommunityMember) {
      return NextResponse.json({ error: "Not a member of this community" }, { status: 403 });
    }
    filteredGroups = filteredGroups.filter(g => g.communityId === communityId);
  }

  return NextResponse.json({ items: filteredGroups });
}

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, topic, communityId } = await request.json();
  if (!name || !topic || !communityId) {
    return NextResponse.json({ error: "Name, topic, and communityId required" }, { status: 400 });
  }

  // Check if user is admin of the community
  const userCommunityRole = userCommunities.find(uc => uc.userId === userId && uc.communityId === communityId);
  if (!userCommunityRole || userCommunityRole.role !== 'admin') {
    return NextResponse.json({ error: "Only community admins can create groups" }, { status: 403 });
  }

  const newGroup = {
    id: `grp-${Date.now()}`,
    communityId,
    name,
    topic,
    createdBy: userId,
    createdAt: new Date()
  };

  groups.push(newGroup);

  // Add group to community's groups list
  const community = communities.find(c => c.id === communityId);
  if (community) {
    community.groups.push(newGroup.id);
  }

  // Auto-join the creator as admin
  userGroups.push({
    userId,
    groupId: newGroup.id,
    joinedAt: new Date(),
    role: 'admin'
  });

  return NextResponse.json({ message: "Group created", item: newGroup });
}
