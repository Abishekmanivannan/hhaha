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

  const { data: communities, error } = await supabaseAdmin
    .from("communities")
    .select("*")
    .in("id", communityIds);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: communities ?? [] });
}

export async function POST(request: Request) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { name, description } = await request.json();
  if (!name || !description) {
    return NextResponse.json({ error: "Name and description required" }, { status: 400 });
  }

  const { data: createdComm, error } = await supabaseAdmin
    .from("communities")
    .insert([{ name, description, groups: [], created_by: effectiveUserId }])
    .select()
    .single();

  if (error || !createdComm) {
    return NextResponse.json({ error: error?.message ?? "Unable to create community" }, { status: 500 });
  }

  await supabaseAdmin.from("user_communities").insert([
    {
      user_id: effectiveUserId,
      community_id: createdComm.id,
      joined_at: new Date().toISOString(),
      role: "admin",
    },
  ]);

  return NextResponse.json({ message: "Community created", item: createdComm });
}
