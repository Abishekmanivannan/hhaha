import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/app/lib/supabase";

export async function POST(request: Request) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { id } = await request.json();
  if (!id) {
    return NextResponse.json({ error: "Group id required" }, { status: 400 });
  }

  const { data: group, error: groupError } = await supabaseAdmin
    .from("groups")
    .select("community_id, name")
    .eq("id", id)
    .single();

  if (groupError || !group) {
    return NextResponse.json({ error: "Group not found" }, { status: 404 });
  }

  const { data: communityMembership, error: communityMembershipError } = await supabaseAdmin
    .from("user_communities")
    .select("community_id")
    .eq("user_id", effectiveUserId)
    .eq("community_id", group.community_id)
    .maybeSingle();

  if (communityMembershipError) {
    return NextResponse.json({ error: communityMembershipError.message }, { status: 500 });
  }

  if (!communityMembership) {
    return NextResponse.json({ error: "Must be a member of the community first" }, { status: 403 });
  }

  const { data: existingMembership, error: membershipError } = await supabaseAdmin
    .from("user_groups")
    .select("id")
    .eq("user_id", effectiveUserId)
    .eq("group_id", id)
    .maybeSingle();

  if (membershipError) {
    return NextResponse.json({ error: membershipError.message }, { status: 500 });
  }

  if (existingMembership) {
    return NextResponse.json({ message: "Already a member" });
  }

  const { error: insertError } = await supabaseAdmin
    .from("user_groups")
    .insert([
      {
        user_id: effectiveUserId,
        group_id: id,
        joined_at: new Date().toISOString(),
        role: "member",
      },
    ]);

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ message: `Joined group ${group.name}` });
}
