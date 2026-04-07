import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { userSettings } from "@/app/lib/data";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let settings = userSettings.find(s => s.userId === userId);
  if (!settings) {
    // Create default settings
    settings = {
      userId,
      notifications: { email: true, push: true, events: true, messages: true },
      privacy: { profileVisible: true, showOnlineStatus: true },
      theme: 'light'
    };
    userSettings.push(settings);
  }

  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const updates = await request.json();
  const settingsIndex = userSettings.findIndex(s => s.userId === userId);

  if (settingsIndex === -1) {
    // Create new settings
    const newSettings = {
      userId,
      notifications: updates.notifications || { email: true, push: true, events: true, messages: true },
      privacy: updates.privacy || { profileVisible: true, showOnlineStatus: true },
      theme: updates.theme || 'light'
    };
    userSettings.push(newSettings);
    return NextResponse.json({ message: "Settings created", settings: newSettings });
  }

  // Update existing settings
  if (updates.notifications) {
    userSettings[settingsIndex].notifications = { ...userSettings[settingsIndex].notifications, ...updates.notifications };
  }
  if (updates.privacy) {
    userSettings[settingsIndex].privacy = { ...userSettings[settingsIndex].privacy, ...updates.privacy };
  }
  if (updates.theme) {
    userSettings[settingsIndex].theme = updates.theme;
  }

  return NextResponse.json({ message: "Settings updated", settings: userSettings[settingsIndex] });
}