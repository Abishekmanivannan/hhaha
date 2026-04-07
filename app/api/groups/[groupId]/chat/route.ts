import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/app/lib/supabase";

export async function GET(request: Request, { params }: { params: Promise<{ groupId: string }> }) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";
  const { groupId } = await params;

  const { data: membership, error: membershipError } = await supabaseAdmin
    .from("user_groups")
    .select("group_id")
    .eq("user_id", effectiveUserId)
    .eq("group_id", groupId)
    .maybeSingle();

  if (membershipError) {
    return NextResponse.json({ error: membershipError.message }, { status: 500 });
  }

  if (!membership) {
    return NextResponse.json({ error: "Not a member of this group" }, { status: 403 });
  }

  const { data, error } = await supabaseAdmin
    .from("group_messages")
    .select("id, group_id, user_id, user_name, text, created_at")
    .eq("group_id", groupId)
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    messages: (data ?? []).map((message) => ({
      id: message.id,
      userId: message.user_id,
      userName: message.user_name,
      text: message.text,
      time: message.created_at ? new Date(message.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "",
      timestamp: message.created_at ?? new Date().toISOString(),
    })),
  });
}

export async function POST(request: Request, { params }: { params: Promise<{ groupId: string }> }) {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";
  const { groupId } = await params;

  const { data: membership, error: membershipError } = await supabaseAdmin
    .from("user_groups")
    .select("group_id")
    .eq("user_id", effectiveUserId)
    .eq("group_id", groupId)
    .maybeSingle();

  if (membershipError) {
    return NextResponse.json({ error: membershipError.message }, { status: 500 });
  }

  if (!membership) {
    return NextResponse.json({ error: "Not a member of this group" }, { status: 403 });
  }

  const body = await request.json();
  const text = body.text?.trim();
  if (!text) return NextResponse.json({ error: "Message text required" }, { status: 400 });

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("full_name")
    .eq("id", effectiveUserId)
    .maybeSingle();

  if (profileError) {
    return NextResponse.json({ error: profileError.message }, { status: 500 });
  }

  const messageRecord = {
    group_id: groupId,
    user_id: effectiveUserId,
    user_name: profile?.full_name || effectiveUserId,
    text,
    created_at: new Date().toISOString(),
  };

  const { data, error } = await supabaseAdmin
    .from("group_messages")
    .insert([messageRecord])
    .select("id, group_id, user_id, user_name, text, created_at")
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Sent", item: {
    id: data?.id,
    userId: data?.user_id,
    userName: data?.user_name,
    text: data?.text,
    time: data?.created_at ? new Date(data.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "",
    timestamp: data?.created_at ?? new Date().toISOString(),
  } });
}
