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

  const joinedCommunityIds = memberships?.map((membership) => membership.community_id) ?? [];

  const query = supabaseAdmin.from("communities").select("*");
  const availableQuery = joinedCommunityIds.length > 0 ? query.not("id", "in", joinedCommunityIds) : query;
  const { data: availableCommunities, error } = await availableQuery;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: availableCommunities ?? [] });
}
