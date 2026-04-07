import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/app/lib/supabase";

const mapProfile = (profile: any) => ({
  id: profile.id,
  email: profile.email,
  fullName: profile.full_name ?? profile.fullName,
  avatar: profile.avatar,
  bio: profile.bio,
  location: profile.location,
  interests: profile.interests,
  createdAt: profile.created_at,
  updatedAt: profile.updated_at,
});

export async function GET() {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { data: user, error } = await supabaseAdmin
    .from("profiles")
    .select("*")
    .eq("id", effectiveUserId)
    .single();

  if (error && error.code !== "PGRST116") {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!user) {
    const { data: newUser, error: insertError } = await supabaseAdmin
      .from("profiles")
      .insert([
        {
          id: effectiveUserId,
          email: "",
          full_name: "New User",
          bio: "",
          location: "",
          interests: [],
        },
      ])
      .select()
      .single();

    if (insertError || !newUser) {
      return NextResponse.json({ error: insertError?.message ?? "Unable to create profile" }, { status: 500 });
    }

    return NextResponse.json({ user: mapProfile(newUser) });
  }

  return NextResponse.json({ user: mapProfile(user) });
}

export async function PUT(request: Request) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const updates = await request.json();
  const payload: Record<string, any> = {};

  if (updates.email !== undefined) payload.email = updates.email;
  if (updates.fullName !== undefined) payload.full_name = updates.fullName;
  if (updates.bio !== undefined) payload.bio = updates.bio;
  if (updates.location !== undefined) payload.location = updates.location;
  if (updates.interests !== undefined) payload.interests = updates.interests;
  if (updates.avatar !== undefined) payload.avatar = updates.avatar;

  payload.updated_at = new Date().toISOString();

  const { data, error } = await supabaseAdmin
    .from("profiles")
    .upsert([{ id: effectiveUserId, ...payload }], { onConflict: "id" })
    .select()
    .maybeSingle();

  const updatedProfile = data;

  if (error || !updatedProfile) {
    return NextResponse.json({ error: error?.message ?? "Unable to update profile" }, { status: 500 });
  }

  return NextResponse.json({ message: "Profile updated", user: mapProfile(updatedProfile) });
}
