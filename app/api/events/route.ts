import { NextResponse } from "next/server";

const events = [
  { id: "event-1", title: "Citrora Summer Picnic", date: "2026-06-12", location: "Central Park" },
  { id: "event-2", title: "Lemon Workshop", date: "2026-07-05", location: "Studio 24" },
  { id: "event-3", title: "Group Meetup: 5K Run", date: "2026-08-01", location: "Riverside" },
];

export async function GET() {
  return NextResponse.json({ items: events });
}
