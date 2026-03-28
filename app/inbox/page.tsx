export const metadata = {
  title: "Inbox - Micro Community Platform",
  description: "Your messages and notifications",
};

import Inbox from "../../components/inbox/Inbox";

export default function InboxPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <Inbox />
      </div>
    </div>
  );
}
