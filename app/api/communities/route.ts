import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { communities, userCommunities } from "@/app/lib/data";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get communities the user has joined
  const joinedCommunityIds = userCommunities
    .filter(uc => uc.userId === userId)
    .map(uc => uc.communityId);

  const joinedCommunities = communities.filter(c => joinedCommunityIds.includes(c.id));

  return NextResponse.json({ items: joinedCommunities });
}

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, description } = await request.json();
  if (!name || !description) {
    return NextResponse.json({ error: "Name and description required" }, { status: 400 });
  }

  const newCommunity = {
    id: `comm-${Date.now()}`,
    name,
    description,
    groups: [],
    createdBy: userId,
    createdAt: new Date()
  };

  communities.push(newCommunity);

  // Auto-join the creator as admin
  userCommunities.push({
    userId,
    communityId: newCommunity.id,
    joinedAt: new Date(),
    role: 'admin'
  });

  return NextResponse.json({ message: "Community created", item: newCommunity });
}
