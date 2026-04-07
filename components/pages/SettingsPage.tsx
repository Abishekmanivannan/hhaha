"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import { useDarkMode } from "@/context/DarkModeContext";

interface UserSettings {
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
}

interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  bio?: string;
  location?: string;
  interests?: string[];
}

export default function SettingsPage() {
  const { darkMode, setDarkMode } = useDarkMode();
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    fetchSettings();
    fetchProfile();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/settings');
      if (response.ok) {
        const data = await response.json();
        setSettings(data.settings);
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error);
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/profile');
      if (response.ok) {
        const data = await response.json();
        setProfile(data.user);
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSettings = async (updates: Partial<UserSettings>) => {
    if (!settings) return;
    setSaving(true);
    try {
      const newSettings = { ...settings, ...updates };
      const response = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (response.ok) {
        setSettings(newSettings);
        // Update dark mode if theme changed
        if (updates.theme) {
          setDarkMode(updates.theme === 'dark');
        }
      }
    } catch (error) {
      console.error('Failed to update settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!profile) return;
    setSaving(true);
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (response.ok) {
        const data = await response.json();
        setProfile(data.user);
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setSaving(false);
    }
  };

  const addInterest = (interest: string) => {
    if (!profile || !interest.trim()) return;
    const interests = profile.interests || [];
    if (interests.length < 8 && !interests.includes(interest.trim())) {
      updateProfile({ interests: [...interests, interest.trim()] });
    }
  };

  const removeInterest = (index: number) => {
    if (!profile) return;
    const interests = profile.interests || [];
    updateProfile({ interests: interests.filter((_, i) => i !== index) });
  };

  if (loading) {
    return (
      <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-white"}`}>
        <Header />
        <main className="max-w-4xl mx-auto px-6 py-10">
          <div className="text-center">Loading settings...</div>
        </main>
      </div>
    );
  }

  if (!settings || !profile) {
    return (
      <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-white"}`}>
        <Header />
        <main className="max-w-4xl mx-auto px-6 py-10">
          <div className="text-center">Failed to load settings or profile</div>
        </main>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-white"}`}>
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <h2 className={`text-3xl font-bold mb-6 ${darkMode ? "text-white" : "text-gray-800"}`}>Settings</h2>

        {/* Profile */}
        <div className={`rounded-xl border p-6 mb-6 ${darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"}`}>
          <h3 className={`text-lg font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>Profile</h3>
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Full Name</label>
              <input
                type="text"
                value={profile?.fullName || ''}
                onChange={(e) => setProfile(prev => prev ? { ...prev, fullName: e.target.value } : null)}
                onBlur={() => profile && updateProfile({ fullName: profile.fullName })}
                className={`px-3 py-2 border rounded w-full ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Bio</label>
              <textarea
                value={profile?.bio || ''}
                onChange={(e) => setProfile(prev => prev ? { ...prev, bio: e.target.value } : null)}
                onBlur={() => profile && updateProfile({ bio: profile.bio })}
                rows={3}
                className={`px-3 py-2 border rounded w-full ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Location</label>
              <input
                type="text"
                value={profile?.location || ''}
                onChange={(e) => setProfile(prev => prev ? { ...prev, location: e.target.value } : null)}
                onBlur={() => profile && updateProfile({ location: profile.location })}
                className={`px-3 py-2 border rounded w-full ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Interests</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {profile?.interests?.map((interest, index) => (
                  <span key={index} className={`inline-flex items-center px-2 py-1 rounded-full text-sm ${darkMode ? "bg-gray-600 text-gray-200" : "bg-blue-100 text-blue-800"}`}>
                    {interest}
                    <button
                      onClick={() => removeInterest(index)}
                      className="ml-1 text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addInterest(tagInput);
                      setTagInput('');
                    }
                  }}
                  placeholder="Add interest..."
                  className={`px-3 py-2 border rounded flex-1 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
                />
                <button
                  onClick={() => {
                    addInterest(tagInput);
                    setTagInput('');
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className={`rounded-xl border p-6 mb-6 ${darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"}`}>
          <h3 className={`text-lg font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>Notifications</h3>
          <div className="space-y-3">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={(e) => updateSettings({
                  notifications: { ...settings.notifications, email: e.target.checked }
                })}
                className="mr-3"
              />
              <span className={darkMode ? "text-gray-300" : "text-gray-700"}>Email notifications</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifications.push}
                onChange={(e) => updateSettings({
                  notifications: { ...settings.notifications, push: e.target.checked }
                })}
                className="mr-3"
              />
              <span className={darkMode ? "text-gray-300" : "text-gray-700"}>Push notifications</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifications.events}
                onChange={(e) => updateSettings({
                  notifications: { ...settings.notifications, events: e.target.checked }
                })}
                className="mr-3"
              />
              <span className={darkMode ? "text-gray-300" : "text-gray-700"}>Event notifications</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifications.messages}
                onChange={(e) => updateSettings({
                  notifications: { ...settings.notifications, messages: e.target.checked }
                })}
                className="mr-3"
              />
              <span className={darkMode ? "text-gray-300" : "text-gray-700"}>Message notifications</span>
            </label>
          </div>
        </div>

        {/* Privacy */}
        <div className={`rounded-xl border p-6 mb-6 ${darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"}`}>
          <h3 className={`text-lg font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>Privacy</h3>
          <div className="space-y-3">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.privacy.profileVisible}
                onChange={(e) => updateSettings({
                  privacy: { ...settings.privacy, profileVisible: e.target.checked }
                })}
                className="mr-3"
              />
              <span className={darkMode ? "text-gray-300" : "text-gray-700"}>Profile visible to others</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.privacy.showOnlineStatus}
                onChange={(e) => updateSettings({
                  privacy: { ...settings.privacy, showOnlineStatus: e.target.checked }
                })}
                className="mr-3"
              />
              <span className={darkMode ? "text-gray-300" : "text-gray-700"}>Show online status</span>
            </label>
          </div>
        </div>

        {/* Appearance */}
        <div className={`rounded-xl border p-6 mb-6 ${darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"}`}>
          <h3 className={`text-lg font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>Appearance</h3>
          <div className="space-y-3">
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Theme</label>
              <select
                value={settings.theme}
                onChange={(e) => updateSettings({ theme: e.target.value as 'light' | 'dark' | 'auto' })}
                className={`px-3 py-2 border rounded ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="auto">Auto</option>
              </select>
            </div>
          </div>
        </div>

        {saving && (
          <div className="text-center text-blue-600">Saving settings...</div>
        )}
      </main>
    </div>
  );
}
