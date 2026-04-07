import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { communities, userCommunities } from "@/app/lib/data";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await request.json();
  if (!id) {
    return NextResponse.json({ error: "Community id required" }, { status: 400 });
  }

  const community = communities.find(c => c.id === id);
  if (!community) {
    return NextResponse.json({ error: "Community not found" }, { status: 404 });
  }

  // Check if already joined
  const existingMembership = userCommunities.find(uc => uc.userId === userId && uc.communityId === id);
  if (existingMembership) {
    return NextResponse.json({ message: "Already a member" });
  }

  // Add membership
  userCommunities.push({
    userId,
    communityId: id,
    joinedAt: new Date(),
    role: 'member'
  });

  return NextResponse.json({ message: `Joined community ${community.name}` });
}
