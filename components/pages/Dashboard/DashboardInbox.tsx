"use client";

import clsx from "clsx";
import {
  ChevronLeft,
  ChevronsRightLeft,
  EllipsisVertical,
  Fullscreen,
  MessageCircle,
  Send,
} from "lucide-react";
import { useState } from "react";

interface Message {
  id: string;
  senderName: string;
  senderAvatar: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  badge?: number;
}

const mockMessages: Message[] = [
  {
    id: "1",
    senderName: "Sarah Johnson",
    senderAvatar: "👩‍💼",
    message: "Hey! How are you doing? I wanted to catch up...",
    timestamp: "5 min ago",
    isRead: false,
    badge: 1,
  },
  {
    id: "2",
    senderName: "Alex Chen",
    senderAvatar: "👨‍💻",
    message: "The project looks great! Let's discuss the details.",
    timestamp: "1 hour ago",
    isRead: false,
    badge: 3,
  },
  {
    id: "3",
    senderName: "Mike Wilson",
    senderAvatar: "👨‍🎨",
    message: "Thanks for your help yesterday!",
    timestamp: "3 hours ago",
    isRead: true,
  },
  {
    id: "4",
    senderName: "Emma Davis",
    senderAvatar: "👩‍🔬",
    message: "Meeting confirmed for tomorrow at 2 PM",
    timestamp: "1 day ago",
    isRead: true,
  },
];

export default function DashboardInbox() {
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [fullScrMode, setFullscreenMode] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const filteredMessages = mockMessages.filter(
    (msg) =>
      msg.senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const selectedMsg = mockMessages.find((m) => m.id === selectedMessage);
  const unreadCount = mockMessages.filter((m) => !m.isRead).length;

  return (
    <div className="h-full flex flex-col lg:flex-row gap-0 lg:gap-6 p-4 lg:p-8 bg-background">
      {/* Messages List - Left Side */}
      <div className="w-full lg:w-80 flex flex-col bg-background rounded-2xl lg:border lg:border-theme/10 overflow-y-auto shadow-sm shadow-theme/5">
        {/* Header */}
        <div className="p-6 border-b border-theme/10 bg-linear-to-r from-background to-theme/5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-montserrat font-bold text-foreground">
              Inbox
            </h2>
            <span className="bg-theme text-background text-xs font-bold px-3 py-1 rounded-full">
              {unreadCount}
            </span>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-background border border-theme/10 text-foreground placeholder-foreground/50 focus:outline-none focus:border-theme/30 focus:ring-1 focus:ring-theme/30 transition"
            />
            <svg
              className="absolute right-3 top-2.5 w-5 h-5 text-foreground/50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 divide-y divide-theme/10">
          {filteredMessages.map((message) => (
            <button
              key={message.id}
              onClick={() => setSelectedMessage(message.id)}
              className={`w-full p-4 text-left transition-all duration-200 group hover:bg-gray-400/40 hover:text-white hover:saturation-125 ${
                selectedMessage === message.id
                  ? "bg-theme/10 border-l-4 border-theme"
                  : ""
              } ${!message.isRead ? "bg-theme/9 font-bold" : ""}`}
            >
              <div className="flex gap-3">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-theme/20 flex items-center justify-center text-xl shrink-0">
                  {message.senderAvatar}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3
                      className={`text-sm font-semibold truncate ${
                        !message.isRead
                          ? "text-theme font-bold"
                          : "text-foreground"
                      }  transition`}
                    >
                      {message.senderName}
                    </h3>
                    {message.badge && !message.isRead && (
                      <span className="bg-theme text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shrink-0">
                        {message.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-foreground/60 mb-2 line-clamp-2">
                    {message.message}
                  </p>
                  <p className="text-xs text-foreground/40">
                    {message.timestamp}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat View - Right Side (Desktop Only) */}
      <div
        className={clsx(
          "hidden lg:flex flex-1 flex-col bg-linear-to-br from-background via-background to-theme/5 rounded-2xl border border-theme/10 overflow-hidden shadow-lg shadow-theme/5 transition-all duration-300",
          fullScrMode ? "fixed inset-0 z-30 rounded-none" : "",
        )}
      >
        {selectedMsg ? (
          <>
            {/* Chat Header */}
            <div className="p-6 border-b border-theme/10 bg-linear-to-r from-background to-theme/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-theme/20 flex items-center justify-center text-2xl">
                  {selectedMsg.senderAvatar}
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-montserrat font-bold text-foreground">
                    {selectedMsg.senderName}
                  </h2>
                  <p className="text-sm text-foreground/60">Active now</p>
                </div>
                {/* Full Screen */}
                <button
                  onClick={() => setFullscreenMode(!fullScrMode)}
                  className="p-2 hover:bg-theme/10 rounded-lg transition"
                >
                  {fullScrMode ? (
                    <ChevronsRightLeft className="w-5 h-5 text-foreground/60" />
                  ) : (
                    <Fullscreen className="w-5 h-5 text-foreground/60" />
                  )}
                </button>
                {/* Three Dots */}
                <button className="p-2 hover:bg-theme/10 rounded-lg transition">
                  <EllipsisVertical className="w-5 h-5 text-foreground/60" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-background">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-theme/20 flex items-center justify-center text-lg shrink-0">
                  {selectedMsg.senderAvatar}
                </div>
                <div>
                  <div className="bg-theme/20 rounded-2xl rounded-tl-none p-4 max-w-xs">
                    <p className="text-foreground text-sm">
                      {selectedMsg.message}
                    </p>
                  </div>
                  <p className="text-xs text-foreground/40 mt-2">
                    {selectedMsg.timestamp}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 flex-row-reverse">
                <div>
                  <div className="bg-theme text-background rounded-2xl rounded-tr-none p-4 max-w-xs">
                    <p className="text-sm">Thanks for reaching out!</p>
                  </div>
                  <p className="text-xs text-foreground/40 mt-2">now</p>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="p-6 border-t border-theme/10 bg-linear-to-r from-background to-theme/5">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 rounded-lg bg-background border border-theme/10 text-foreground placeholder-foreground/50 focus:outline-none focus:border-theme/50 focus:ring-1 focus:ring-theme/30 transition"
                />
                <button className="p-3 bg-theme hover:bg-theme/90 text-background rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-theme/40">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-theme/10 flex items-center justify-center mb-4">
              <MessageCircle className="w-10 h-10 text-theme/40" />
            </div>
            <h3 className="text-lg font-montserrat font-semibold text-foreground mb-2">
              No message selected
            </h3>
            <p className="text-foreground/60 text-center max-w-xs">
              Select a conversation from the list to start chatting
            </p>
          </div>
        )}
      </div>

      {/* Mobile Chat View */}
      {selectedMessage && (
        <div
          className={
            "lg:hidden fixed inset-0 bg-background z-30 overflow-hidden"
          }
        >
          {selectedMsg && (
            <div className="h-full flex flex-col ">
              {/* Chat Header */}
              <div className="px-4 py-4 border-b border-theme/10 flex items-center justify-between bg-linear-to-r from-background to-theme/10">
                <div className="flex items-center gap-3">
                  {/* Back Button  */}
                  <button
                    onClick={() => setSelectedMessage(null)}
                    className="  p-2 bg-theme/10 hover:bg-theme r transition rounded-full"
                  >
                    <ChevronLeft />
                  </button>
                  <div className="w-10 h-10 rounded-full bg-theme/20 flex items-center justify-center text-lg">
                    {selectedMsg.senderAvatar}
                  </div>
                  <div className="flex-1">
                    <h2 className="font-montserrat font-bold text-foreground">
                      {selectedMsg.senderName}
                    </h2>
                    <p className="text-xs text-foreground/60">Active now</p>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-background">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-theme/20 flex items-center justify-center text-sm shrink-0">
                    {selectedMsg.senderAvatar}
                  </div>
                  <div>
                    <div className="bg-theme/20 rounded-2xl rounded-tl-none p-3 max-w-xs">
                      <p className="text-foreground text-sm">
                        {selectedMsg.message}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 flex-row-reverse">
                  <div>
                    <div className="bg-theme text-background rounded-2xl rounded-tr-none p-3 max-w-xs">
                      <p className="text-sm">Thanks for reaching out!</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-theme/10">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 rounded-lg bg-background border border-theme/10 text-foreground placeholder-foreground/50 text-sm focus:outline-none focus:border-theme/50"
                  />
                  <button className="p-2 bg-theme hover:bg-theme/90 text-background rounded-lg transition">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.40337464,22.99 3.50612381,23.1 4.13003138,22.8429026 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13003138,1.16886077 C3.34915502,0.9 2.40337464,0.9 1.77946707,1.42775393 C0.994591707,2.1 0.837622041,3.0426455 1.15159189,3.82813234 L3.03521743,10.2691254 C3.03521743,10.4262227 3.19218622,10.5833201 3.50612381,10.5833201 L16.691526,11.3688071 C16.6915026,11.3688071 17.1624089,11.3688071 17.1624089,10.9450888 L17.1624089,11.8876732 C17.1624089,12.4744748 16.6915026,12.4744748 16.6915026,12.4744748 Z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
