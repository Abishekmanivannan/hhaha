import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/app/lib/supabase";

export async function GET(request: Request) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const url = new URL(request.url);
  const communityId = url.searchParams.get("communityId");

  const { data: memberships, error: membershipError } = await supabaseAdmin
    .from("user_groups")
    .select("group_id")
    .eq("user_id", effectiveUserId);

  if (membershipError) {
    return NextResponse.json({ error: membershipError.message }, { status: 500 });
  }

  const joinedGroupIds = memberships?.map((membership) => membership.group_id) ?? [];

  if (communityId) {
    const { data: communityMembership, error: communityMembershipError } = await supabaseAdmin
      .from("user_communities")
      .select("role")
      .eq("user_id", effectiveUserId)
      .eq("community_id", communityId)
      .single();

    if (communityMembershipError || !communityMembership) {
      return NextResponse.json({ error: "Not a member of this community" }, { status: 403 });
    }
  }

  if (joinedGroupIds.length === 0) {
    return NextResponse.json({ items: [] });
  }

  const { data: groups, error } = await supabaseAdmin
    .from("groups")
    .select("*")
    .in("id", joinedGroupIds);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const groupList = groups ?? [];
  const filteredGroups = communityId
    ? groupList.filter((group) => group.community_id === communityId)
    : groupList;

  return NextResponse.json({ items: filteredGroups });
}

export async function POST(request: Request) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { name, topic, communityId } = await request.json();
  if (!name || !topic || !communityId) {
    return NextResponse.json({ error: "Name, topic, and communityId required" }, { status: 400 });
  }

  const { data: communityMembership, error: communityMembershipError } = await supabaseAdmin
    .from("user_communities")
    .select("role")
    .eq("user_id", effectiveUserId)
    .eq("community_id", communityId)
    .single();

  if (communityMembershipError || !communityMembership || communityMembership.role !== "admin") {
    return NextResponse.json({ error: "Only community admins can create groups" }, { status: 403 });
  }

  const { data: createdGroup, error } = await supabaseAdmin
    .from("groups")
    .insert([
      {
        community_id: communityId,
        name,
        topic,
        created_by: effectiveUserId,
      },
    ])
    .select()
    .single();

  if (error || !createdGroup) {
    return NextResponse.json({ error: error?.message ?? "Unable to create group" }, { status: 500 });
  }

  await supabaseAdmin.from("user_groups").insert([
    {
      user_id: effectiveUserId,
      group_id: createdGroup.id,
      joined_at: new Date().toISOString(),
      role: "admin",
    },
  ]);

  return NextResponse.json({ message: "Group created", item: createdGroup });
}
