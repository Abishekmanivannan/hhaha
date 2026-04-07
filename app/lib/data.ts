export type Community = {
  id: string;
  name: string;
  description: string;
  groups: string[];
  createdBy: string;
  createdAt: Date;
};

export type Group = {
  id: string;
  communityId: string;
  name: string;
  topic: string;
  createdBy: string;
  createdAt: Date;
};

export type ChatMessage = {
  id: string;
  userId: string;
  userName: string;
  text: string;
  time: string;
  timestamp: Date;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  createdBy: string;
  attendees: string[];
};

export type UserProfile = {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  bio?: string;
  location?: string;
  interests?: string[];
  createdAt: Date;
  updatedAt: Date;
};

export type UserSettings = {
  userId: string;
  notifications: {
    email: boolean;
    push: boolean;
    events: boolean;
    messages: boolean;
  };
  privacy: {
    profileVisible: boolean;
    showOnlineStatus: boolean;
  };
  theme: 'light' | 'dark' | 'auto';
};

export type UserCommunity = {
  userId: string;
  communityId: string;
  joinedAt: Date;
  role: 'member' | 'admin';
};

export type UserGroup = {
  userId: string;
  groupId: string;
  joinedAt: Date;
  role: 'member' | 'admin';
};

export const communities: Community[] = [
  { id: "comm-1", name: "Citrora Chefs", description: "Citrus cooking lovers.", groups: ["group-1"], createdBy: "user-1", createdAt: new Date("2026-01-01") },
  { id: "comm-2", name: "Lemonade Makers", description: "Fresh beverage creators.", groups: ["group-2"], createdBy: "user-1", createdAt: new Date("2026-01-02") },
];

export const groups: Group[] = [
  { id: "group-1", communityId: "comm-1", name: "Citrus Runners", topic: "Outdoor fitness.", createdBy: "user-1", createdAt: new Date("2026-01-01") },
  { id: "group-2", communityId: "comm-2", name: "Zest Writers", topic: "Creative writing.", createdBy: "user-1", createdAt: new Date("2026-01-02") },
];

export const events: Event[] = [
  { id: "event-1", title: "Citrora Summer Picnic", description: "Join us for a fun picnic with citrus-themed activities.", date: "2026-06-12", location: "Central Park", createdBy: "user-1", attendees: [] },
  { id: "event-2", title: "Lemon Workshop", description: "Learn to make the perfect lemonade.", date: "2026-07-05", location: "Studio 24", createdBy: "user-1", attendees: [] },
  { id: "event-3", title: "Group Meetup: 5K Run", description: "Weekly 5K run for fitness enthusiasts.", date: "2026-08-01", location: "Riverside", createdBy: "user-1", attendees: [] },
];

export const users: UserProfile[] = [
  { id: "user-1", email: "admin@citrora.com", fullName: "Admin User", bio: "Founder of Citrora", location: "New York", interests: ["Cooking", "Fitness"], createdAt: new Date("2026-01-01"), updatedAt: new Date("2026-01-01") },
];

export const userSettings: UserSettings[] = [
  {
    userId: "user-1",
    notifications: { email: true, push: true, events: true, messages: true },
    privacy: { profileVisible: true, showOnlineStatus: true },
    theme: 'light'
  }
];

export const userCommunities: UserCommunity[] = [
  { userId: "user-1", communityId: "comm-1", joinedAt: new Date("2026-01-01"), role: "admin" },
  { userId: "user-1", communityId: "comm-2", joinedAt: new Date("2026-01-02"), role: "member" },
];

export const userGroups: UserGroup[] = [
  { userId: "user-1", groupId: "group-1", joinedAt: new Date("2026-01-01"), role: "admin" },
  { userId: "user-1", groupId: "group-2", joinedAt: new Date("2026-01-02"), role: "member" },
];

export const groupChats: Record<string, ChatMessage[]> = {
  "group-1": [
    { id: "g1-1", userId: "user-1", userName: "Admin User", text: "Welcome to Citrus Runners!", time: "09:00", timestamp: new Date("2026-01-01T09:00:00") },
  ],
  "group-2": [
    { id: "g2-1", userId: "user-1", userName: "Admin User", text: "Hello Zest Writers!", time: "10:15", timestamp: new Date("2026-01-02T10:15:00") },
  ],
};
