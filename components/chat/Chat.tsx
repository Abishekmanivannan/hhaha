"use client";

import { useEffect, useRef, useState } from "react";

type Msg = {
  id: string;
  author: string;
  text: string;
  time: string;
  avatar?: string;
  system?: boolean;
  reactions?: { emoji: string; count: number }[];
};

type Channel = {
  id: string;
  name: string;
  topic?: string;
  messages: Msg[];
};

const MOCK_CHANNELS: Channel[] = [
  {
    id: "ch-general",
    name: "# general",
    topic: "Talk about day-to-day community news",
    messages: [
      { id: "s1", author: "System", text: "Welcome to the General channel!", time: "Today", system: true },
      { id: "m1", author: "Alice", text: "Hey everyone — excited for today's meetup!", time: "02:02 PM", avatar: "A" },
      { id: "m2", author: "You", text: "Same here! I'll bring snacks.", time: "02:05 PM", avatar: "Y", reactions: [{ emoji: "👍", count: 2 }] },
      { id: "m3", author: "Bob", text: "What time does it start?", time: "02:08 PM", avatar: "B" },
    ],
  },
  {
    id: "ch-project",
    name: "# project-x",
    topic: "Coordination for Project X",
    messages: [
      { id: "m4", author: "DevBot", text: "CI passed — deployment scheduled.", time: "Yesterday", avatar: "D" },
    ],
  },
  {
    id: "ch-random",
    name: "# random",
    topic: "Non-work chatter",
    messages: [
      { id: "m5", author: "Sam", text: "Look at this cute dog pic! 🐶", time: "2d", avatar: "S" },
    ],
  },
];

export default function Chat() {
  const [channels, setChannels] = useState<Channel[]>(MOCK_CHANNELS);
  const [active, setActive] = useState<string>(MOCK_CHANNELS[0].id);
  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const activeChannel = channels.find((c) => c.id === active) || channels[0];

  const getTime = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [active, channels.length]);

  const send = () => {
    if (!text.trim()) return;
    const msg: Msg = { id: String(Date.now()), author: "You", text: text.trim(), time: getTime(), avatar: "Y" };
    setChannels((prev) => prev.map((c) => (c.id === active ? { ...c, messages: [...c.messages, msg] } : c)));
    setText("");
    setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: "smooth" }), 30);
  };

  const react = (channelId: string, msgId: string, emoji: string) => {
    setChannels((prev) => prev.map(c => {
      if (c.id !== channelId) return c;
      return {
        ...c,
        messages: c.messages.map(m => m.id === msgId ? { ...m, reactions: (m.reactions || []).concat([{ emoji, count: 1 }]) } : m)
      };
    }));
  };

  return (
    <div className="h-screen overflow-hidden rounded-lg shadow-lg bg-gray-50 text-gray-900">
      <div className="grid grid-cols-12 h-full">
        {/* Left - servers + channels */}
        <div className="col-span-2 border-r p-3 flex flex-col bg-white border-gray-200">
          <div className="flex items-center justify-center mb-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white">M</div>
          </div>
          <div className="flex-1 overflow-auto">
            <div className="mb-4">
              <div className="text-xs uppercase px-2 mb-2 text-gray-500">Channels</div>
              <nav className="space-y-1">
                {channels.map((ch) => (
                  <button key={ch.id} onClick={() => setActive(ch.id)} className={`w-full text-left px-3 py-2 rounded flex items-center gap-2 ${
                    ch.id === active ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100 text-gray-700'
                  }`}>
                    <span className="text-sm">{ch.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
          <div className="pt-3 text-xs text-gray-500">Logged in as <span className="text-gray-900 font-medium">You</span></div>
        </div>

        {/* Center - messages */}
        <div className="col-span-7 p-4 flex flex-col bg-white">
          <header className="flex items-center justify-between border-b pb-3 mb-3 border-gray-200">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{activeChannel.name}</h2>
              <p className="text-xs text-gray-600">{activeChannel.topic}</p>
            </div>
            <div className="text-sm text-gray-600">{activeChannel.messages.length} messages</div>
          </header>

          <div className="flex-1 overflow-y-auto pr-2">
            <div className="space-y-4">
              {activeChannel.messages.map((m) => (
                <div key={m.id} className={`flex gap-3 ${m.system ? 'justify-center' : ''}`}>
                  {!m.system && (
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold bg-gray-200 text-gray-700">{m.avatar || m.author[0]}</div>
                  )}
                  <div className={`flex-1 ${
                    m.system ? `text-center text-sm text-gray-500` : ''
                  }`}>
                    {!m.system && (
                      <div className="flex items-baseline gap-2">
                        <span className="font-medium text-sm text-gray-900">{m.author}</span>
                        <span className="text-xs text-gray-500">{m.time}</span>
                      </div>
                    )}
                    <div className={`mt-1 ${
                      m.system ? `italic` : `text-sm text-gray-700`
                    }`}>{m.text}</div>
                    {!m.system && m.reactions && m.reactions.length > 0 && (
                      <div className="mt-2 flex items-center gap-2">
                        {m.reactions.map((r, i) => (
                          <button key={i} className="text-xs px-2 py-0.5 rounded flex items-center gap-1 bg-gray-100 text-gray-700 hover:bg-gray-200">{r.emoji} <span className="text-gray-600">{r.count}</span></button>
                        ))}
                      </div>
                    )}
                    {!m.system && (
                      <div className="mt-2">
                        <button onClick={() => react(activeChannel.id, m.id, '👍')} className="text-xs mr-2 text-gray-500 hover:text-gray-700">React</button>
                        <button className="text-xs text-gray-500 hover:text-gray-700">Reply</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={scrollRef} />
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <button className="px-3 py-2 rounded bg-gray-100 hover:bg-gray-200 text-gray-700">😊</button>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                placeholder={`Message ${activeChannel.name}`}
                className="flex-1 px-3 py-2 rounded focus:outline-none bg-gray-50 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 border border-gray-200"
              />
              <button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Send</button>
            </div>
          </div>
        </div>

        {/* Right - members */}
        <aside className="col-span-3 border-l p-4 bg-gray-50 border-gray-200">
          <h3 className="text-sm font-semibold mb-3 text-gray-900">Members</h3>
          <ul className="space-y-3">
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center bg-blue-500 text-white">A</div>
                <div>
                  <div className="font-medium text-gray-900">Alice</div>
                  <div className="text-xs text-gray-500">Online</div>
                </div>
              </div>
              <div className="text-xs text-gray-500">Moderator</div>
            </li>
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center bg-green-500 text-white">B</div>
                <div>
                  <div className="font-medium text-gray-900">Bob</div>
                  <div className="text-xs text-gray-500">Away</div>
                </div>
              </div>
              <div className="text-xs text-gray-500">Member</div>
            </li>
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center bg-purple-500 text-white">Y</div>
                <div>
                  <div className="font-medium text-gray-900">You</div>
                  <div className="text-xs text-gray-500">Online</div>
                </div>
              </div>
              <div className="text-xs text-gray-500">You</div>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
