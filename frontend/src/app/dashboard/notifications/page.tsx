"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Bell, ArrowLeft, CheckCheck, X, Filter, Settings,
  Heart, MessageCircle, UserPlus, CalendarDays, FileText,
  Sparkles, AtSign, AlertCircle, CheckCircle2, Users, Camera,
  Globe, Hash, Briefcase, Play, Trash2, Clock, MoreHorizontal,
  UserCheck, Megaphone, Star, ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Notification {
  id: string;
  type: "like" | "comment" | "follow" | "mention" | "system" | "alert" | "post" | "report" | "achievement";
  icon: React.ElementType;
  color: string;
  bg: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  platform?: string;
}

const PLATFORM_MAP: Record<string, { icon: React.ElementType; color: string }> = {
  Instagram: { icon: Camera, color: "text-pink-400" },
  Facebook: { icon: Globe, color: "text-blue-500" },
  X: { icon: Hash, color: "text-slate-300" },
  LinkedIn: { icon: Briefcase, color: "text-blue-400" },
  YouTube: { icon: Play, color: "text-red-500" },
};

const ALL_NOTIFICATIONS: Notification[] = [
  { id: "1", type: "like", icon: Heart, color: "text-rose-400", bg: "bg-rose-500/10", title: "New likes on your post", message: "Your Instagram post '5 AI Tools to scale design' received 47 new likes.", time: "5 min ago", read: false, platform: "Instagram" },
  { id: "2", type: "comment", icon: MessageCircle, color: "text-blue-400", bg: "bg-blue-500/10", title: "New comment received", message: "@designguru commented on your LinkedIn post: 'Great insights! Would love to see more.'", time: "12 min ago", read: false, platform: "LinkedIn" },
  { id: "3", type: "follow", icon: UserPlus, color: "text-emerald-400", bg: "bg-emerald-500/10", title: "New follower", message: "@creativemind_ started following you on Instagram.", time: "18 min ago", read: false, platform: "Instagram" },
  { id: "4", type: "mention", icon: AtSign, color: "text-purple-400", bg: "bg-purple-500/10", title: "You were mentioned", message: "@socialpulse mentioned you in a post on X: 'Check out this amazing tool by @john...'", time: "32 min ago", read: false, platform: "X" },
  { id: "5", type: "post", icon: CalendarDays, color: "text-indigo-400", bg: "bg-indigo-500/10", title: "Post published successfully", message: "Your scheduled LinkedIn post 'Growth Strategies' has been published.", time: "1 hour ago", read: false, platform: "LinkedIn" },
  { id: "6", type: "alert", icon: AlertCircle, color: "text-amber-400", bg: "bg-amber-500/10", title: "Engagement drop detected", message: "Your Facebook page engagement dropped 12% this week compared to last week.", time: "2 hours ago", read: false, platform: "Facebook" },
  { id: "7", type: "system", icon: Sparkles, color: "text-blue-400", bg: "bg-blue-500/10", title: "AI caption ready", message: "AI Studio generated 5 caption options for your next Instagram post.", time: "3 hours ago", read: true, platform: "Instagram" },
  { id: "8", type: "report", icon: FileText, color: "text-amber-400", bg: "bg-amber-500/10", title: "Weekly report ready", message: "Your Week 25 performance report is now available to download.", time: "5 hours ago", read: true },
  { id: "9", type: "achievement", icon: Star, color: "text-yellow-400", bg: "bg-yellow-500/10", title: "Milestone achieved!", message: "Congratulations! Your YouTube channel crossed 40K subscribers.", time: "8 hours ago", read: true, platform: "YouTube" },
  { id: "10", type: "like", icon: Heart, color: "text-rose-400", bg: "bg-rose-500/10", title: "New likes on your post", message: "Your X thread '10 productivity tips' received 234 likes.", time: "12 hours ago", read: true, platform: "X" },
  { id: "11", type: "follow", icon: UserPlus, color: "text-emerald-400", bg: "bg-emerald-500/10", title: "New followers", message: "You gained 28 new followers across Instagram and LinkedIn in the last 24 hours.", time: "1 day ago", read: true },
  { id: "12", type: "system", icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10", title: "Competitor analysis complete", message: "Analysis of your top 3 competitors has been updated with latest data.", time: "1 day ago", read: true },
  { id: "13", type: "alert", icon: AlertCircle, color: "text-rose-400", bg: "bg-rose-500/10", title: "Account sync error", message: "Could not sync data with X (Twitter) API. Please reconnect your account.", time: "2 days ago", read: true, platform: "X" },
  { id: "14", type: "mention", icon: AtSign, color: "text-blue-400", bg: "bg-blue-500/10", title: "Tagged in a post", message: "@techreview tagged you in a Facebook post about AI trends.", time: "2 days ago", read: true, platform: "Facebook" },
  { id: "15", type: "comment", icon: MessageCircle, color: "text-green-400", bg: "bg-green-500/10", title: "Reply to your comment", message: "@socialmediapro replied to your comment on YouTube: 'Totally agree with you!'", time: "3 days ago", read: true, platform: "YouTube" },
  { id: "16", type: "system", icon: Users, color: "text-purple-400", bg: "bg-purple-500/10", title: "Team member joined", message: "Sarah Chen has accepted your invitation and joined your team as an Editor.", time: "3 days ago", read: true },
  { id: "17", type: "report", icon: FileText, color: "text-indigo-400", bg: "bg-indigo-500/10", title: "Monthly report generated", message: "May 2026 comprehensive analytics report is ready for review.", time: "4 days ago", read: true },
  { id: "18", type: "achievement", icon: Megaphone, color: "text-orange-400", bg: "bg-orange-500/10", title: "Top creator badge", message: "You earned the 'Top Creator' badge on LinkedIn for consistent engagement.", time: "5 days ago", read: true, platform: "LinkedIn" },
];

type FilterTab = "all" | "unread" | "likes" | "comments" | "alerts" | "system";

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "likes", label: "Likes" },
  { id: "comments", label: "Comments" },
  { id: "alerts", label: "Alerts" },
  { id: "system", label: "System" },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(ALL_NOTIFICATIONS);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [showPreferences, setShowPreferences] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const filtered = notifications.filter(n => {
    if (activeFilter === "all") return true;
    if (activeFilter === "unread") return !n.read;
    if (activeFilter === "likes") return n.type === "like";
    if (activeFilter === "comments") return n.type === "comment";
    if (activeFilter === "alerts") return n.type === "alert" || n.type === "mention";
    if (activeFilter === "system") return n.type === "system" || n.type === "report" || n.type === "achievement" || n.type === "post" || n.type === "follow";
    return true;
  });

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <div className="space-y-6 pb-10 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <motion.h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            Notifications
            {unreadCount > 0 && (
              <span className="text-sm font-medium px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {unreadCount} new
              </span>
            )}
          </motion.h1>
          <motion.p className="text-slate-400 mt-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            Stay updated with your social media activity and platform insights.
          </motion.p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline" size="sm" className="border-white/10 text-slate-300 hover:text-white hover:bg-white/5">
              <CheckCheck className="w-4 h-4 mr-1.5" /> Mark all read
            </Button>
          )}
          <Button onClick={() => setShowPreferences(!showPreferences)} variant="outline" size="sm" className="border-white/10 text-slate-300 hover:text-white hover:bg-white/5">
            <Settings className="w-4 h-4 mr-1.5" /> Preferences
          </Button>
        </div>
      </div>

      {/* Notification Preferences Panel */}
      <AnimatePresence>
        {showPreferences && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="overflow-hidden"
          >
            <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
              <CardHeader className="p-5 pb-3">
                <CardTitle className="text-sm font-semibold text-white">Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="p-5 pt-0 space-y-3">
                {[
                  { label: "Likes & Reactions", desc: "When someone likes your content", enabled: true },
                  { label: "Comments & Replies", desc: "When someone comments or replies", enabled: true },
                  { label: "New Followers", desc: "When you gain new followers", enabled: true },
                  { label: "Mentions & Tags", desc: "When someone mentions your account", enabled: true },
                  { label: "Post Published", desc: "When your scheduled posts go live", enabled: true },
                  { label: "Alerts & Warnings", desc: "Engagement drops, sync errors, etc.", enabled: true },
                  { label: "Reports & Analytics", desc: "When reports are ready", enabled: false },
                  { label: "Milestones & Achievements", desc: "When you hit important milestones", enabled: true },
                ].map((pref, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                    <div>
                      <p className="text-sm text-white font-medium">{pref.label}</p>
                      <p className="text-xs text-slate-400">{pref.desc}</p>
                    </div>
                    <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${pref.enabled ? "bg-indigo-600" : "bg-slate-700"}`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform ${pref.enabled ? "translate-x-6" : "translate-x-1"}`} />
                    </button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {FILTER_TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
              activeFilter === tab.id
                ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/30 shadow-lg"
                : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            {tab.label}
            {tab.id === "unread" && unreadCount > 0 && (
              <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                <Bell className="w-8 h-8 text-slate-500" />
              </div>
              <h3 className="text-lg font-medium text-white mb-1">All caught up!</h3>
              <p className="text-sm text-slate-400">No notifications to show for this filter.</p>
            </motion.div>
          ) : (
            filtered.map((notification, i) => {
              const Icon = notification.icon;
              const PlatformIcon = notification.platform ? PLATFORM_MAP[notification.platform]?.icon : null;

              return (
                <motion.div
                  key={notification.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.25 }}
                  className={`group relative flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                    notification.read
                      ? "bg-[#0f1219] border-white/5 hover:bg-white/[0.02]"
                      : "bg-indigo-500/5 border-indigo-500/15 hover:bg-indigo-500/10"
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  {/* Unread Indicator */}
                  {!notification.read && (
                    <span className="absolute top-4 left-4 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 mt-1" />
                  )}

                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/5 ${notification.bg} ${!notification.read ? "ml-3" : ""}`}>
                    <Icon className={`w-5 h-5 ${notification.color}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className={`text-sm font-semibold truncate ${notification.read ? "text-white" : "text-white"}`}>
                        {notification.title}
                      </h4>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {notification.platform && PlatformIcon && (() => {
                          const PIcon = PlatformIcon;
                          return (
                            <span className={`${PLATFORM_MAP[notification.platform]?.color || "text-slate-400"}`}>
                              <PIcon className="w-3.5 h-3.5" />
                            </span>
                          );
                        })()}
                        <span className="text-[11px] text-slate-500 whitespace-nowrap">{notification.time}</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed pr-8">{notification.message}</p>
                  </div>

                  {/* Actions */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!notification.read && (
                      <button
                        onClick={(e) => { e.stopPropagation(); markAsRead(notification.id); }}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-white/5 transition-colors"
                        title="Mark as read"
                      >
                        <CheckCheck className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteNotification(notification.id); }}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-white/5 transition-colors"
                      title="Delete"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
        {[
          { label: "Total Notifications", value: notifications.length.toString(), icon: Bell, color: "text-blue-400", bg: "bg-blue-500/10" },
          { label: "Unread", value: unreadCount.toString(), icon: Bell, color: "text-indigo-400", bg: "bg-indigo-500/10" },
          { label: "Likes Today", value: "47", icon: Heart, color: "text-rose-400", bg: "bg-rose-500/10" },
          { label: "New Followers", value: "28", icon: UserPlus, color: "text-emerald-400", bg: "bg-emerald-500/10" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="p-4 rounded-xl bg-[#0f1219] border border-white/5 shadow-lg flex items-center gap-4"
          >
            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-xs text-slate-400">{stat.label}</p>
              <p className="text-lg font-bold text-white">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
