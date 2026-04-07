import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { events, userCommunities, communities } from "@/app/lib/data";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get events from communities the user has joined
  const joinedCommunityIds = userCommunities
    .filter(uc => uc.userId === userId)
    .map(uc => uc.communityId);

  const relevantEvents = events.filter(e => joinedCommunityIds.includes(e.createdBy) || joinedCommunityIds.some(cid => communities.find(c => c.id === cid)?.createdBy === e.createdBy));

  return NextResponse.json({ items: relevantEvents });
}

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title, description, date, location } = await request.json();
  if (!title || !description || !date || !location) {
    return NextResponse.json({ error: "All fields required" }, { status: 400 });
  }

  const newEvent = {
    id: `event-${Date.now()}`,
    title,
    description,
    date,
    location,
    createdBy: userId,
    attendees: [userId] // Creator automatically attends
  };

  events.push(newEvent);
  return NextResponse.json({ message: "Event created", item: newEvent });
}
