import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/app/lib/supabase";

type InboxMessage = {
  id: string;
  userId: string;
  userName: string;
  text: string;
  time: string;
  timestamp: string;
  groupId: string;
  groupName: string;
};

export async function GET() {
  const { userId } = await auth();
  const effectiveUserId = userId || "user-1";

  const { data: memberships, error: membershipError } = await supabaseAdmin
    .from("user_groups")
    .select("group_id")
    .eq("user_id", effectiveUserId);

  if (membershipError) {
    return NextResponse.json({ error: membershipError.message }, { status: 500 });
  }

  const groupIds = memberships?.map((membership) => membership.group_id) ?? [];
  if (groupIds.length === 0) {
    return NextResponse.json({ messages: [] });
  }

  const { data: messages, error: messagesError } = await supabaseAdmin
    .from("group_messages")
    .select("id, group_id, user_id, user_name, text, created_at")
    .in("group_id", groupIds)
    .order("created_at", { ascending: false })
    .limit(50);

  if (messagesError) {
    return NextResponse.json({ error: messagesError.message }, { status: 500 });
  }

  const { data: groups, error: groupsError } = await supabaseAdmin
    .from("groups")
    .select("id, name")
    .in("id", groupIds);

  if (groupsError) {
    return NextResponse.json({ error: groupsError.message }, { status: 500 });
  }

  const groupNameById = (groups ?? []).reduce((acc: Record<string, string>, group) => {
    if (group?.id) acc[group.id] = group.name;
    return acc;
  }, {});

  return NextResponse.json({
    messages: (messages ?? []).map((message) => ({
      id: message.id,
      userId: message.user_id,
      userName: message.user_name,
      text: message.text,
      time: message.created_at ? new Date(message.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "",
      timestamp: message.created_at ?? new Date().toISOString(),
      groupId: message.group_id,
      groupName: groupNameById[message.group_id] ?? "Unknown Group",
    })),
  });
}
