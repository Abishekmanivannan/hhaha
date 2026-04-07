import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/app/lib/supabase";

export async function GET() {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { data: communityMemberships, error: communityError } = await supabaseAdmin
    .from("user_communities")
    .select("community_id")
    .eq("user_id", effectiveUserId);

  if (communityError) {
    return NextResponse.json({ error: communityError.message }, { status: 500 });
  }

  const joinedCommunityIds = communityMemberships?.map((membership) => membership.community_id) ?? [];
  if (joinedCommunityIds.length === 0) {
    return NextResponse.json({ items: [] });
  }

  const { data: groupMemberships, error: groupError } = await supabaseAdmin
    .from("user_groups")
    .select("group_id")
    .eq("user_id", effectiveUserId);

  if (groupError) {
    return NextResponse.json({ error: groupError.message }, { status: 500 });
  }

  const joinedGroupIds = groupMemberships?.map((membership) => membership.group_id) ?? [];

  let query = supabaseAdmin.from("groups").select("*").in("community_id", joinedCommunityIds);
  if (joinedGroupIds.length > 0) {
    query = query.not("id", "in", joinedGroupIds);
  }

  const { data: availableGroups, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: availableGroups ?? [] });
}
