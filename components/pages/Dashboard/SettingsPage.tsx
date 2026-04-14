"use client";

import { useState } from "react";

interface Setting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  action: () => void;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([
    {
      id: "notifications",
      label: "Push Notifications",
      description: "Receive push notifications for new messages",
      enabled: true,
      action: () => {
        // Example action: Request notification permission
        if (Notification.permission === "default") {
          Notification.requestPermission().then((permission) => {
            if (permission === "granted") {
              alert("Notifications enabled!");
            } else {
              alert("Notifications permission denied.");
            }
          });
        }
      },
    },
    {
      id: "sounds",
      label: "Message Sounds",
      description: "Play sound when receiving new messages",
      enabled: true,
      action: () => {
        // Example action: Play a sound
      },
    },
    {
      id: "privacy",
      label: "Show Online Status",
      description: "Let others see when you are online",
      enabled: false,
      action: () => {},
    },
    {
      id: "read-receipts",
      label: "Read Receipts",
      description: "Share when you have read messages",
      enabled: true,
      action: () => {},
    },
    {
      id: "typing",
      label: "Typing Indicator",
      description: "Show typing status while composing",
      enabled: true,
      action: () => {},
    },
  ]);

  const toggleSetting = (id: string) => {
    setSettings(
      settings.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    );
  };

  return (
    <div className="p-4 lg:p-8 max-w-4xl">
      <div className="bg-linear-to-br from-background via-background to-theme/5 rounded-2xl border border-theme/10 overflow-hidden shadow-lg shadow-theme/5">
        {/* Header */}
        <div className="p-8 border-b border-theme/10 bg-linear-to-r from-background to-theme/10">
          <h1 className="text-3xl lg:text-4xl font-montserrat font-bold text-foreground mb-2">
            Settings
          </h1>
          <p className="text-foreground/60">
            Manage your preferences and account
          </p>
        </div>

        {/* Notification Settings */}
        <div className="p-8 border-b border-theme/10">
          <h2 className="text-xl font-bold text-foreground mb-6">
            Notifications
          </h2>
          <div className="space-y-4">
            {settings.slice(0, 3).map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between p-4 rounded-lg bg-background border border-theme/10 hover:border-theme/20 transition"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    {setting.label}
                  </p>
                  <p className="text-sm text-foreground/60">
                    {setting.description}
                  </p>
                </div>
                <button
                  onClick={() => toggleSetting(setting.id)}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    setting.enabled ? "bg-theme" : "bg-foreground/20"
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-background transition-transform ${
                      setting.enabled ? "translate-x-7" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="p-8 border-b border-theme/10">
          <h2 className="text-xl font-bold text-foreground mb-6">
            Privacy & Behavior
          </h2>
          <div className="space-y-4">
            {settings.slice(3, 5).map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between p-4 rounded-lg bg-background border border-theme/10 hover:border-theme/20 transition"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    {setting.label}
                  </p>
                  <p className="text-sm text-foreground/60">
                    {setting.description}
                  </p>
                </div>
                <button
                  onClick={() => toggleSetting(setting.id)}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    setting.enabled ? "bg-theme" : "bg-foreground/20"
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-background transition-transform ${
                      setting.enabled ? "translate-x-7" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Display Settings */}
        <div className="p-8 border-b border-theme/10">
          <h2 className="text-xl font-bold text-foreground mb-6">Display</h2>
          <div className="space-y-4">
            {settings.slice(5).map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between p-4 rounded-lg bg-background border border-theme/10 hover:border-theme/20 transition"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    {setting.label}
                  </p>
                  <p className="text-sm text-foreground/60">
                    {setting.description}
                  </p>
                </div>
                <button
                  onClick={() => toggleSetting(setting.id)}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    setting.enabled ? "bg-theme" : "bg-foreground/20"
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-background transition-transform ${
                      setting.enabled ? "translate-x-7" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="p-8">
          <h2 className="text-xl font-bold text-foreground mb-6">
            Danger Zone
          </h2>
          <div className="space-y-4">
            <button className="w-full p-4 rounded-lg border border-red-500/50 text-red-600 hover:bg-red-500/10 transition text-left">
              <p className="font-semibold">Reset All Settings</p>
              <p className="text-sm text-red-600/70">
                Restore all settings to default values
              </p>
            </button>
            <button className="w-full p-4 rounded-lg border border-red-500/50 text-red-600 hover:bg-red-500/10 transition text-left">
              <p className="font-semibold">Delete Account</p>
              <p className="text-sm text-red-600/70">
                Permanently delete your account and all data
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
