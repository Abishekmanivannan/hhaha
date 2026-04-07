import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/app/lib/supabase";

const defaultSettings = {
  notifications: { email: true, push: true, events: true, messages: true },
  privacy: { profileVisible: true, showOnlineStatus: true },
  theme: 'light',
};

export async function GET() {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { data, error } = await supabaseAdmin
    .from("user_settings")
    .select("user_id, notifications, privacy, theme")
    .eq("user_id", effectiveUserId)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (data) {
    return NextResponse.json({ settings: data });
  }

  const { data: insertedSettings, error: insertError } = await supabaseAdmin
    .from("user_settings")
    .insert([{ user_id: effectiveUserId, ...defaultSettings }])
    .select("user_id, notifications, privacy, theme")
    .maybeSingle();

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ settings: insertedSettings });
}

export async function PUT(request: Request) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const updates = await request.json();
  const settings = {
    user_id: effectiveUserId,
    notifications: updates.notifications ?? defaultSettings.notifications,
    privacy: updates.privacy ?? defaultSettings.privacy,
    theme: updates.theme ?? defaultSettings.theme,
  };

  const { data, error } = await supabaseAdmin
    .from("user_settings")
    .upsert(settings, { onConflict: "user_id" })
    .select("user_id, notifications, privacy, theme")
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Settings updated", settings: data });
}
