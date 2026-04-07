"use client";

import { useState, useEffect } from "react";
import { useDarkMode } from "@/context/DarkModeContext";

type Tab = "posts" | "communities" | "about";
type Status = "online" | "offline" | "dnd";
type AvatarColor = "blue" | "purple" | "pink" | "green" | "orange" | "red";

interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  bio?: string;
  location?: string;
  interests?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export default function Profile() {
  const { darkMode, setDarkMode } = useDarkMode();
  const [activeTab, setActiveTab] = useState<Tab>("posts");
  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState<Status>("online");
  const [nameColor, setNameColor] = useState<"blue" | "purple" | "pink" | "green">("blue");
  const [avatarColor, setAvatarColor] = useState<AvatarColor>("blue");
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/profile');
      if (response.ok) {
        const data = await response.json();
        setUserProfile(data.user);
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    setSaving(true);
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (response.ok) {
        const data = await response.json();
        setUserProfile(data.user);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProfile = () => {
    if (!userProfile) return;
    updateProfile(userProfile);
  };

  const addInterest = (interest: string) => {
    if (!userProfile || !interest.trim()) return;
    const interests = userProfile.interests || [];
    if (interests.length < 8 && !interests.includes(interest.trim())) {
      updateProfile({ interests: [...interests, interest.trim()] });
    }
  };

  const removeInterest = (index: number) => {
    if (!userProfile) return;
    const interests = userProfile.interests || [];
    updateProfile({ interests: interests.filter((_, i) => i !== index) });
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!userProfile) {
    return <div className="min-h-screen flex items-center justify-center">Profile not found</div>;
  }

  const nameColorMap = {
    blue: "text-blue-600",
    purple: "text-purple-600",
    pink: "text-pink-600",
    green: "text-green-600",
  };

  const avatarColorMap: Record<AvatarColor, string> = {
    blue: "bg-blue-500",
    purple: "bg-purple-500",
    pink: "bg-pink-500",
    green: "bg-green-500",
    orange: "bg-orange-500",
    red: "bg-red-500",
  };

  const statusColorMap = {
    online: "bg-green-500",
    offline: "bg-gray-500",
    dnd: "bg-red-500",
  };

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      {/* Dark Mode Toggle - Top Left */}
      <div className="fixed top-4 left-4 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-3 rounded-full transition shadow-lg ${
            darkMode
              ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      <div className="max-w-5xl mx-auto">
      {/* Cover Photo */}
      <div className={`h-40 sm:h-48 bg-gradient-to-r from-blue-600 to-blue-400 relative rounded-t-lg transition ${
        darkMode ? "from-blue-900 to-blue-700" : "from-blue-600 to-blue-400"
      }`}>
        <button className="absolute bottom-4 right-4 px-3 py-1 bg-white/20 hover:bg-white/30 text-white text-sm rounded transition">🖼️ Change Cover</button>
      </div>

      {/* Profile Content */}
      <div className={`px-4 sm:px-8 pb-8 transition ${darkMode ? "bg-gray-800" : "bg-white"}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 sm:gap-6 -mt-12 sm:-mt-16 mb-6">
          {/* Avatar with Status */}
          <div className="relative z-10">
            <div className={`w-24 sm:w-32 h-24 sm:h-32 rounded-full ${avatarColorMap[avatarColor]} border-4 border-white flex items-center justify-center text-4xl sm:text-5xl font-bold text-white shadow-lg`}>
              Y
            </div>
            <div className={`absolute bottom-3 right-3 w-6 h-6 ${statusColorMap[status]} rounded-full border-4 border-white`} title={`Status: ${status}`} />
            {isEditing && (
              <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 shadow-lg">
                📷
              </button>
            )}
          </div>

          {/* User Info Section */}
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              {isEditing ? (
                <input
                  type="text"
                  value={userProfile.fullName}
                  onChange={(e) => setUserProfile({...userProfile, fullName: e.target.value})}
                  className={`text-2xl sm:text-3xl font-bold px-2 py-1 border rounded transition ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
                />
              ) : (
                <h1 className={`text-2xl sm:text-3xl font-bold ${nameColorMap[nameColor as keyof typeof nameColorMap]}`}>
                  {userProfile.fullName}
                </h1>
              )}
              {isEditing && (
                <select value={nameColor} onChange={(e) => setNameColor(e.target.value as "blue" | "purple" | "pink" | "green")} className={`px-2 py-1 text-sm border rounded transition ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}>
                  <option value="blue">Blue</option>
                  <option value="purple">Purple</option>
                  <option value="pink">Pink</option>
                  <option value="green">Green</option>
                </select>
              )}
            </div>
            <p className={`text-lg transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>@{userProfile.email.split('@')[0]}</p>
            {isEditing ? (
              <textarea
                value={userProfile.bio || ''}
                onChange={(e) => setUserProfile({...userProfile, bio: e.target.value})}
                placeholder="Tell us about yourself..."
                className={`mt-2 w-full px-2 py-1 border rounded transition ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
                rows={2}
              />
            ) : (
              <p className={`mt-2 transition ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                {userProfile.bio || "Building communities, one chat at a time 🚀"}
              </p>
            )}

            {/* Location */}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-gray-500">📍</span>
              {isEditing ? (
                <input
                  type="text"
                  value={userProfile.location || ''}
                  onChange={(e) => setUserProfile({...userProfile, location: e.target.value})}
                  placeholder="Your location"
                  className={`px-2 py-1 border rounded transition ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
                />
              ) : (
                <span className={`transition ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  {userProfile.location || "Somewhere on Earth"}
                </span>
              )}
            </div>

            {/* Status Selector */}
            {isEditing && (
              <div className="flex gap-2 mt-3">
                {(["online", "offline", "dnd"] as Status[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatus(s)}
                    className={`px-3 py-1 text-sm rounded flex items-center gap-2 transition ${
                      status === s
                        ? darkMode ? "bg-gray-700 font-medium" : "bg-gray-200 font-medium"
                        : darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"
                    } ${darkMode ? "text-white" : "text-gray-900"}`}
                  >
                    <span className={`w-2 h-2 rounded-full ${statusColorMap[s]}`} />
                    {s === "dnd" ? "Do Not Disturb" : s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 flex-wrap">
              {isEditing ? (
                <>
                  <button onClick={handleSaveProfile} disabled={saving} className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition disabled:opacity-50">
                    {saving ? "Saving..." : "✓ Save"}
                  </button>
                  <button onClick={() => setIsEditing(false)} className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition">
                    ✕ Cancel
                  </button>
                </>
              ) : (
                <button onClick={() => setIsEditing(true)} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition">
                  ✏️ Edit Profile
                </button>
              )}
              <button className={`px-6 py-2 rounded-lg font-medium transition ${
                darkMode
                  ? "border border-gray-600 text-gray-300 hover:bg-gray-700"
                  : "border border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}>
                👥 Follow
              </button>
              <button className={`px-6 py-2 rounded-lg font-medium transition ${
                darkMode
                  ? "border border-gray-600 text-gray-300 hover:bg-gray-700"
                  : "border border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}>
                💬 Message
              </button>
            </div>
          </div>
        </div>

        {/* Avatar & Name Color Editor */}
        {isEditing && (
          <div className={`p-4 rounded-lg mb-6 border transition ${
            darkMode 
              ? "bg-blue-900/30 border-blue-700"
              : "bg-blue-50 border-blue-200"
          }`}>
            <h3 className={`font-semibold mb-3 transition ${darkMode ? "text-white" : "text-gray-900"}`}>Customize Profile</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`text-sm font-medium transition ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Avatar Color</label>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {(["blue", "purple", "pink", "green", "orange", "red"] as AvatarColor[]).map((c) => (
                    <button
                      key={c}
                      onClick={() => setAvatarColor(c)}
                      className={`w-8 h-8 rounded-full ${avatarColorMap[c]} ${avatarColor === c ? "ring-2 ring-offset-2 ring-blue-600" : ""}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
          <div className={`text-center p-4 rounded-lg border transition ${
            darkMode
              ? "bg-blue-900/40 border-blue-700"
              : "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200"
          }`}>
            <div className="text-2xl font-bold text-blue-600">847</div>
            <div className={`text-xs sm:text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Followers</div>
          </div>
          <div className={`text-center p-4 rounded-lg border transition ${
            darkMode
              ? "bg-purple-900/40 border-purple-700"
              : "bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200"
          }`}>
            <div className="text-2xl font-bold text-purple-600">312</div>
            <div className={`text-xs sm:text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Following</div>
          </div>
          <div className={`text-center p-4 rounded-lg border transition ${
            darkMode
              ? "bg-green-900/40 border-green-700"
              : "bg-gradient-to-br from-green-50 to-green-100 border-green-200"
          }`}>
            <div className="text-2xl font-bold text-green-600">24</div>
            <div className={`text-xs sm:text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Communities</div>
          </div>
          <div className={`text-center p-4 rounded-lg border transition ${
            darkMode
              ? "bg-pink-900/40 border-pink-700"
              : "bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200"
          }`}>
            <div className="text-2xl font-bold text-pink-600">156</div>
            <div className={`text-xs sm:text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Posts</div>
          </div>
        </div>

        {/* Tags/Interests Section */}
        <div className={`p-4 rounded-lg border mb-6 transition ${
          darkMode
            ? "bg-purple-900/30 border-purple-700"
            : "bg-gradient-to-r from-blue-50 to-purple-50 border-gray-200"
        }`}>
          <h3 className={`font-semibold mb-3 transition ${darkMode ? "text-white" : "text-gray-900"}`}>Interests & Tags</h3>
          <div className="flex gap-2 flex-wrap mb-3">
            {(userProfile.interests || []).map((interest, idx) => (
              <div key={idx} className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border text-sm transition ${
                darkMode
                  ? "bg-gray-700 border-gray-600 text-gray-200"
                  : "bg-white border-blue-200 text-gray-700"
              }`}>
                #{interest}
                {isEditing && (
                  <button onClick={() => removeInterest(idx)} className={`font-bold ml-1 transition ${darkMode ? "text-gray-400 hover:text-red-400" : "text-gray-400 hover:text-red-500"}`}>
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          {isEditing && (
            <div className="flex gap-2">
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addInterest(tagInput)}
                placeholder="Add interest..."
                className={`flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                  darkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "border-gray-300 bg-white"
                }`}
              />
              <button onClick={() => addInterest(tagInput)} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">
                Add
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className={`border-b sticky top-0 z-20 transition ${
        darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      }`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-8 flex gap-4 sm:gap-8">
          <button
            onClick={() => setActiveTab("posts")}
            className={`py-4 font-medium border-b-2 transition text-sm sm:text-base ${
              activeTab === "posts"
                ? "border-blue-600 text-blue-600"
                : darkMode ? "border-transparent text-gray-400 hover:text-gray-300" : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            📝 Posts
          </button>
          <button
            onClick={() => setActiveTab("communities")}
            className={`py-4 font-medium border-b-2 transition text-sm sm:text-base ${
              activeTab === "communities"
                ? "border-blue-600 text-blue-600"
                : darkMode ? "border-transparent text-gray-400 hover:text-gray-300" : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            🏘️ Communities
          </button>
          <button
            onClick={() => setActiveTab("about")}
            className={`py-4 font-medium border-b-2 transition text-sm sm:text-base ${
              activeTab === "about"
                ? "border-blue-600 text-blue-600"
                : darkMode ? "border-transparent text-gray-400 hover:text-gray-300" : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            ℹ️ About
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={`max-w-5xl mx-auto px-4 sm:px-8 py-6 min-h-screen transition ${
        darkMode ? "bg-gray-900" : "bg-gray-50"
      }`}>
        {activeTab === "posts" && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`p-4 sm:p-5 rounded-lg border hover:shadow-md transition ${
                darkMode
                  ? "bg-gray-800 border-gray-700 hover:border-gray-600"
                  : "bg-white border-gray-200"
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full ${avatarColorMap[avatarColor]} flex items-center justify-center text-white font-bold flex-shrink-0`}>Y</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className={`font-semibold ${nameColorMap[nameColor as keyof typeof nameColorMap]}`}>You</h4>
                      <span className={`text-xs transition ${darkMode ? "text-gray-500" : "text-gray-500"}`}>@yourhandle</span>
                      <span className={`text-xs transition ${darkMode ? "text-gray-500" : "text-gray-500"}`}>• {2 - i} hours ago</span>
                    </div>
                    <p className={`mt-2 break-words transition ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Just launched the new chat feature! The community is loving it so far. 🎉 Come join and say hi!</p>
                    <div className={`flex gap-4 mt-3 text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                      <button className={`transition ${darkMode ? "hover:text-red-400" : "hover:text-red-600"}`} >❤️ 234</button>
                      <button className={`transition ${darkMode ? "hover:text-blue-400" : "hover:text-blue-600"}`}>💬 45</button>
                      <button className={`transition ${darkMode ? "hover:text-green-400" : "hover:text-green-600"}`}>↗️ 12</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "communities" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Local Gardeners", members: 234, desc: "Growing together 🌱", icon: "🌱" },
              { name: "Tech Enthusiasts", members: 1203, desc: "Latest in tech & innovation", icon: "💻" },
              { name: "Book Club", members: 89, desc: "Monthly book discussions", icon: "📚" },
              { name: "Dog Lovers", members: 456, desc: "Share your pups! 🐕", icon: "🐕" },
              { name: "Coffee Addicts", members: 567, desc: "Best coffee spots & tips", icon: "☕" },
              { name: "Gaming Squad", members: 892, desc: "Let's play together!", icon: "🎮" },
            ].map((c, i) => (
              <div key={i} className={`p-4 rounded-lg border hover:shadow-md transition ${
                darkMode
                  ? "bg-gray-800 border-gray-700 hover:border-gray-600"
                  : "bg-white border-gray-200"
              }`}>
                <div className="flex items-start justify-between mb-2">
                  <span className="text-3xl">{c.icon}</span>
                  <span className={`w-2 h-2 rounded-full ${statusColorMap["online"]}`} />
                </div>
                <h3 className={`font-semibold transition ${darkMode ? "text-white" : "text-gray-900"}`}>{c.name}</h3>
                <p className={`text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{c.desc}</p>
                <p className={`text-xs mt-2 transition ${darkMode ? "text-gray-500" : "text-gray-500"}`}>👥 {c.members} members · Active</p>
                <button className={`mt-3 w-full px-3 py-2 text-sm rounded transition font-medium ${
                  darkMode
                    ? "border border-blue-600 text-blue-400 hover:bg-blue-600/20"
                    : "border border-blue-300 text-blue-600 hover:bg-blue-50"
                }`}>
                  View Community
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "about" && (
          <div className="space-y-4">
            <div className={`p-6 rounded-lg border transition ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}>
              <h3 className={`font-semibold text-lg mb-4 transition ${darkMode ? "text-white" : "text-gray-900"}`}>About</h3>
              <div className={`space-y-4 transition ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                <div>
                  <p className={`font-medium text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Bio</p>
                  <p className="mt-1">Building communities, one chat at a time 🚀. Passionate about connecting people.</p>
                </div>
                <div>
                  <p className={`font-medium text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Location</p>
                  <p className="mt-1">📍 San Francisco, CA</p>
                </div>
                <div>
                  <p className={`font-medium text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Joined</p>
                  <p className="mt-1">📅 March 2024</p>
                </div>
                <div>
                  <p className={`font-medium text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Current Status</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`w-3 h-3 rounded-full ${statusColorMap[status]}`} />
                    <p>{status === "dnd" ? "Do Not Disturb" : status.charAt(0).toUpperCase() + status.slice(1)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-lg border transition ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}>
              <h3 className={`font-semibold text-lg mb-4 transition ${darkMode ? "text-white" : "text-gray-900"}`}>Achievements</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {["🌟 Community Champion", "💬 Active Member", "🎯 Helpful", "🚀 Trendsetter", "💎 Premium", "🏆 Top Contributor"].map((badge, i) => (
                  <div key={i} className={`text-center p-3 rounded-lg border transition ${
                    darkMode
                      ? "bg-yellow-900/30 border-yellow-700"
                      : "bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200"
                  }`}>
                    <p className="text-lg">{badge.split(" ")[0]}</p>
                    <p className={`text-xs mt-1 transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{badge.slice(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
}
