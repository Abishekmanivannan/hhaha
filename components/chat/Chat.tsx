"use client";

import { useEffect, useRef, useState } from "react";

interface ChatProps {
  darkMode?: boolean;
}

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

export default function Chat({ darkMode = false }: ChatProps) {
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
    <div className={`h-screen overflow-hidden rounded-lg shadow-lg transition ${
      darkMode
        ? "bg-gray-900 text-white"
        : "bg-[#0f172a] text-white"
    }`}>
      <div className="grid grid-cols-12 h-full">
        {/* Left - servers + channels */}
        <div className={`col-span-2 border-r p-3 flex flex-col transition ${
          darkMode
            ? "bg-gray-800 border-gray-700"
            : "bg-[#0b1220] border-black/20"
        }`}>
          <div className="flex items-center justify-center mb-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">M</div>
          </div>
          <div className="flex-1 overflow-auto">
            <div className="mb-4">
              <div className={`text-xs uppercase px-2 mb-2 transition ${
                darkMode ? "text-gray-400" : "text-gray-400"
              }`}>Channels</div>
              <nav className="space-y-1">
                {channels.map((ch) => (
                  <button key={ch.id} onClick={() => setActive(ch.id)} className={`w-full text-left px-3 py-2 rounded flex items-center gap-2 transition ${
                    darkMode
                      ? `${ch.id === active ? 'bg-gray-700' : 'hover:bg-gray-700/50'}`
                      : `${ch.id === active ? 'bg-white/5' : 'hover:bg-white/5'}`
                  }`}>
                    <span className="text-sm text-gray-200">{ch.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
          <div className={`pt-3 text-xs transition ${
            darkMode ? "text-gray-400" : "text-gray-400"
          }`}>Logged in as <span className="text-white font-medium">You</span></div>
        </div>

        {/* Center - messages */}
        <div className={`col-span-7 p-4 flex flex-col transition ${
          darkMode ? "bg-gray-900" : "bg-[#071029]"
        }`}>
          <header className={`flex items-center justify-between border-b pb-3 mb-3 transition ${
            darkMode ? "border-gray-700" : "border-white/5"
          }`}>
            <div>
              <h2 className={`text-lg font-semibold transition ${
                darkMode ? "text-white" : "text-white"
              }`}>{activeChannel.name}</h2>
              <p className={`text-xs transition ${
                darkMode ? "text-gray-400" : "text-gray-300"
              }`}>{activeChannel.topic}</p>
            </div>
            <div className={`text-sm transition ${
              darkMode ? "text-gray-400" : "text-gray-300"
            }`}>{activeChannel.messages.length} messages</div>
          </header>

          <div className="flex-1 overflow-y-auto pr-2">
            <div className="space-y-4">
              {activeChannel.messages.map((m) => (
                <div key={m.id} className={`flex gap-3 ${m.system ? 'justify-center' : ''}`}>
                  {!m.system && (
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition ${
                      darkMode ? "bg-gray-700 text-white" : "bg-gray-700 text-white"
                    }`}>{m.avatar || m.author[0]}</div>
                  )}
                  <div className={`flex-1 ${
                    m.system ? `text-center text-sm ${
                      darkMode ? "text-gray-500" : "text-gray-400"
                    }` : ''
                  }`}>
                    {!m.system && (
                      <div className="flex items-baseline gap-2">
                        <span className={`font-medium text-sm transition ${
                          darkMode ? "text-white" : "text-white"
                        }`}>{m.author}</span>
                        <span className={`text-xs transition ${
                          darkMode ? "text-gray-500" : "text-gray-400"
                        }`}>{m.time}</span>
                      </div>
                    )}
                    <div className={`mt-1 ${
                      m.system ? `italic` : `text-sm ${
                        darkMode ? "text-gray-300" : "text-gray-100"
                      }`
                    }`}>{m.text}</div>
                    {!m.system && m.reactions && m.reactions.length > 0 && (
                      <div className="mt-2 flex items-center gap-2">
                        {m.reactions.map((r, i) => (
                          <button key={i} className={`text-xs px-2 py-0.5 rounded flex items-center gap-1 transition ${
                            darkMode
                              ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                              : "bg-white/10 text-gray-200 hover:bg-white/20"
                          }`}>{r.emoji} <span className={darkMode ? "text-gray-300" : "text-gray-200"}>{r.count}</span></button>
                        ))}
                      </div>
                    )}
                    {!m.system && (
                      <div className="mt-2">
                        <button onClick={() => react(activeChannel.id, m.id, '👍')} className={`text-xs mr-2 transition ${
                          darkMode
                            ? "text-gray-400 hover:text-white"
                            : "text-gray-300 hover:text-white"
                        }`}>React</button>
                        <button className={`text-xs transition ${
                          darkMode
                            ? "text-gray-400 hover:text-white"
                            : "text-gray-300 hover:text-white"
                        }`}>Reply</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={scrollRef} />
            </div>
          </div>

          <div className={`mt-3 pt-3 border-t transition ${
            darkMode ? "border-gray-700" : "border-white/5"
          }`}>
            <div className="flex items-center gap-2">
              <button className={`px-3 py-2 rounded transition ${
                darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-white/5 hover:bg-white/10"
              }`}>😊</button>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                placeholder={`Message ${activeChannel.name}`}
                className={`flex-1 px-3 py-2 rounded focus:outline-none transition ${
                  darkMode
                    ? "bg-gray-700 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500"
                    : "bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                }`}
              />
              <button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">Send</button>
            </div>
          </div>
        </div>

        {/* Right - members */}
        <aside className={`col-span-3 border-l p-4 transition ${
          darkMode
            ? "bg-gray-900 border-gray-700"
            : "bg-[#071029] border-black/20"
        }`}>
          <h3 className={`text-sm font-semibold mb-3 transition ${
            darkMode ? "text-gray-300" : "text-gray-300"
          }`}>Members</h3>
          <ul className="space-y-3">
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                  darkMode ? "bg-gray-700 text-white" : "bg-gray-700 text-white"
                }`}>A</div>
                <div>
                  <div className={`font-medium transition ${
                    darkMode ? "text-white" : "text-white"
                  }`}>Alice</div>
                  <div className={`text-xs transition ${
                    darkMode ? "text-gray-500" : "text-gray-400"
                  }`}>Online</div>
                </div>
              </div>
              <div className={`text-xs transition ${
                darkMode ? "text-gray-500" : "text-gray-400"
              }`}>Moderator</div>
            </li>
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                  darkMode ? "bg-gray-700 text-white" : "bg-gray-700 text-white"
                }`}>B</div>
                <div>
                  <div className={`font-medium transition ${
                    darkMode ? "text-white" : "text-white"
                  }`}>Bob</div>
                  <div className={`text-xs transition ${
                    darkMode ? "text-gray-500" : "text-gray-400"
                  }`}>Away</div>
                </div>
              </div>
              <div className={`text-xs transition ${
                darkMode ? "text-gray-500" : "text-gray-400"
              }`}>Member</div>
            </li>
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                  darkMode ? "bg-gray-700 text-white" : "bg-gray-700 text-white"
                }`}>Y</div>
                <div>
                  <div className={`font-medium transition ${
                    darkMode ? "text-white" : "text-white"
                  }`}>You</div>
                  <div className={`text-xs transition ${
                    darkMode ? "text-gray-500" : "text-gray-400"
                  }`}>Online</div>
                </div>
              </div>
              <div className={`text-xs transition ${
                darkMode ? "text-gray-500" : "text-gray-400"
              }`}>You</div>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
