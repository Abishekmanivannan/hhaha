import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { users, UserProfile } from "@/app/lib/data";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = users.find(u => u.id === userId);
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ user });
}

export async function PUT(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const updates = await request.json();
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  // Update allowed fields
  const allowedFields: (keyof UserProfile)[] = ['fullName', 'bio', 'location', 'interests', 'avatar'];
  allowedFields.forEach(field => {
    if (updates[field] !== undefined) {
      users[userIndex][field] = updates[field];
    }
  });

  users[userIndex].updatedAt = new Date();

  return NextResponse.json({ message: "Profile updated", user: users[userIndex] });
}