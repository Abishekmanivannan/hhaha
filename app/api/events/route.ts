import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/app/lib/supabase";

export async function GET() {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { data: memberships, error: membershipError } = await supabaseAdmin
    .from("user_communities")
    .select("community_id")
    .eq("user_id", effectiveUserId);

  if (membershipError) {
    return NextResponse.json({ error: membershipError.message }, { status: 500 });
  }

  const communityIds = memberships?.map((membership) => membership.community_id) ?? [];
  if (communityIds.length === 0) {
    return NextResponse.json({ items: [] });
  }

  const { data: events, error } = await supabaseAdmin
    .from("events")
    .select("*")
    .in("community_id", communityIds);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: events ?? [] });
}

export async function POST(request: Request) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { title, description, date, location, communityId } = await request.json();
  if (!title || !description || !date || !location || !communityId) {
    return NextResponse.json({ error: "All fields required" }, { status: 400 });
  }

  const { data: createdEvent, error } = await supabaseAdmin
    .from("events")
    .insert([
      {
        title,
        description,
        date,
        location,
        community_id: communityId,
        created_by: effectiveUserId,
        attendees: [effectiveUserId],
      },
    ])
    .select()
    .single();

  if (error || !createdEvent) {
    return NextResponse.json({ error: error?.message ?? "Unable to create event" }, { status: 500 });
  }

  return NextResponse.json({ message: "Event created", item: createdEvent });
}
