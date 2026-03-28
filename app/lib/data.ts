export type Community = {
  id: string;
  name: string;
  description: string;
  groups: string[];
};

export type Group = {
  id: string;
  communityId: string;
  name: string;
  topic: string;
};

export type ChatMessage = {
  id: string;
  user: string;
  text: string;
  time: string;
};

export const communities: Community[] = [
  { id: "comm-1", name: "Citrora Chefs", description: "Citrus cooking lovers.", groups: ["group-1"] },
  { id: "comm-2", name: "Lemonade Makers", description: "Fresh beverage creators.", groups: ["group-2"] },
];

export const groups: Group[] = [
  { id: "group-1", communityId: "comm-1", name: "Citrus Runners", topic: "Outdoor fitness." },
  { id: "group-2", communityId: "comm-2", name: "Zest Writers", topic: "Creative writing." },
];

export const groupChats: Record<string, ChatMessage[]> = {
  "group-1": [
    { id: "g1-1", user: "Anonymous", text: "Welcome to Citrus Runners!", time: "09:00" },
  ],
  "group-2": [
    { id: "g2-1", user: "Anonymous", text: "Hello Zest Writers!", time: "10:15" },
  ],
};
