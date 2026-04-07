import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/app/lib/supabase";

export async function POST(request: Request) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { id } = await request.json();
  if (!id) {
    return NextResponse.json({ error: "Community id required" }, { status: 400 });
  }

  const { data: community, error: communityError } = await supabaseAdmin
    .from("communities")
    .select("id, name")
    .eq("id", id)
    .single();

  if (communityError || !community) {
    return NextResponse.json({ error: "Community not found" }, { status: 404 });
  }

  const { data: existingMembership, error: existingError } = await supabaseAdmin
    .from("user_communities")
    .select("id")
    .eq("user_id", effectiveUserId)
    .eq("community_id", id)
    .maybeSingle();

  if (existingError) {
    return NextResponse.json({ error: existingError.message }, { status: 500 });
  }

  if (existingMembership) {
    return NextResponse.json({ message: "Already a member" });
  }

  const { error: insertError } = await supabaseAdmin
    .from("user_communities")
    .insert([
      {
        user_id: effectiveUserId,
        community_id: id,
        joined_at: new Date().toISOString(),
        role: "member",
      },
    ]);

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ message: `Joined community ${community.name}` });
}
