"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Calendar, MapPin, Link2,
  Camera, Globe, Hash, Briefcase, Play, Users, Heart,
  TrendingUp, Edit2, Sparkles, Star,
  CheckCircle2, Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AreaChart, Area, ResponsiveContainer, Tooltip
} from "recharts";

const PLATFORMS = [
  { name: "Instagram", icon: Camera, handle: "@socialpulse_ai", color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/20", followers: "24.5K", engagement: "5.2%" },
  { name: "Facebook", icon: Globe, handle: "/SocialPulseAI", color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20", followers: "18.2K", engagement: "3.8%" },
  { name: "X", icon: Hash, handle: "@socialpulse", color: "text-slate-300", bg: "bg-slate-500/10", border: "border-slate-500/20", followers: "12.8K", engagement: "6.1%" },
  { name: "LinkedIn", icon: Briefcase, handle: "SocialPulse AI", color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20", followers: "8.4K", engagement: "4.3%" },
  { name: "YouTube", icon: Play, handle: "/c/SocialPulseAI", color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", followers: "40.2K", engagement: "7.8%" },
];

const ACTIVITY_DATA = [
  { month: "Jan", value: 28 }, { month: "Feb", value: 35 }, { month: "Mar", value: 42 },
  { month: "Apr", value: 38 }, { month: "May", value: 51 }, { month: "Jun", value: 48 },
];

const RECENT_ACTIVITY = [
  { id: 1, action: "Published a post", detail: "Instagram - '5 AI Tools to scale your design workflow'", time: "2 hours ago", icon: Camera, color: "text-pink-400", bg: "bg-pink-500/10" },
  { id: 2, action: "Engagement milestone", detail: "LinkedIn post reached 500+ reactions", time: "5 hours ago", icon: Heart, color: "text-rose-400", bg: "bg-rose-500/10" },
  { id: 3, action: "New follower milestone", detail: "YouTube channel crossed 40K subscribers", time: "1 day ago", icon: Users, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { id: 4, action: "AI caption generated", detail: "Generated 5 caption options for Facebook post", time: "2 days ago", icon: Sparkles, color: "text-purple-400", bg: "bg-purple-500/10" },
  { id: 5, action: "Report generated", detail: "Weekly performance report is ready", time: "3 days ago", icon: TrendingUp, color: "text-blue-400", bg: "bg-blue-500/10" },
];

const BADGES = [
  { name: "Top Creator", icon: Award, color: "text-yellow-400", bg: "bg-yellow-500/10", desc: "Consistent engagement leader" },
  { name: "AI Power User", icon: Sparkles, color: "text-purple-400", bg: "bg-purple-500/10", desc: "Generated 100+ AI captions" },
  { name: "Growth Guru", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10", desc: "10K follower growth in 30 days" },
  { name: "Content Star", icon: Star, color: "text-blue-400", bg: "bg-blue-500/10", desc: "50+ posts published" },
];

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@socialpulse.ai",
    title: "Social Media Manager & Content Strategist",
    location: "San Francisco, CA",
    website: "socialpulse.ai",
    bio: "Passionate about social media strategy and AI-powered content creation. Helping brands grow their online presence with data-driven decisions.",
    joined: "January 2024",
  });

  const [tempProfile, setTempProfile] = useState(profile);

  const handleSave = () => {
    setProfile(tempProfile);
    setEditing(false);
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setEditing(false);
  };

  return (
    <div className="space-y-6 pb-10 max-w-5xl">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold tracking-tight text-white">Profile</h1>
        <p className="text-slate-400 mt-1">Your personal profile and account overview.</p>
      </motion.div>

      {/* Profile Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0f1219] to-[#1a1a2e] p-6 sm:p-8 shadow-xl"
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row items-start gap-6">
          {/* Avatar */}
          <div className="group relative">
            <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg shadow-blue-500/20 flex-shrink-0">
              {profile.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
            </div>
            <button className="absolute bottom-1 right-1 w-8 h-8 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-lg transition-colors border-2 border-[#0f1219]">
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
                <p className="text-sm text-slate-400 mt-0.5">{profile.title}</p>
                <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{profile.location}</span>
                  <span className="flex items-center gap-1"><Link2 className="w-3.5 h-3.5" />{profile.website}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />Joined {profile.joined}</span>
                </div>
              </div>
              <Button
                onClick={() => setEditing(!editing)}
                variant="outline"
                size="sm"
                className="border-white/10 text-slate-300 hover:text-white hover:bg-white/5 flex-shrink-0"
              >
                <Edit2 className="w-4 h-4 mr-1.5" /> {editing ? "Cancel" : "Edit Profile"}
              </Button>
            </div>
            <p className="text-sm text-slate-300 mt-4 leading-relaxed max-w-2xl">{profile.bio}</p>
          </div>
        </div>
      </motion.div>

      {/* Edit Profile Form */}
      {editing && (
        <motion.div
          initial={{ opacity: 0, y: -10, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -10, height: 0 }}
          className="overflow-hidden"
        >
          <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-sm font-semibold text-white">Edit Profile</CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-0 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Full Name</Label>
                  <Input value={tempProfile.name} onChange={e => setTempProfile(p => ({ ...p, name: e.target.value }))} className="bg-black/40 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Email</Label>
                  <Input value={tempProfile.email} onChange={e => setTempProfile(p => ({ ...p, email: e.target.value }))} className="bg-black/40 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Title</Label>
                  <Input value={tempProfile.title} onChange={e => setTempProfile(p => ({ ...p, title: e.target.value }))} className="bg-black/40 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Location</Label>
                  <Input value={tempProfile.location} onChange={e => setTempProfile(p => ({ ...p, location: e.target.value }))} className="bg-black/40 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Website</Label>
                  <Input value={tempProfile.website} onChange={e => setTempProfile(p => ({ ...p, website: e.target.value }))} className="bg-black/40 border-white/10 text-white" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">Bio</Label>
                <textarea
                  value={tempProfile.bio}
                  onChange={e => setTempProfile(p => ({ ...p, bio: e.target.value }))}
                  rows={3}
                  className="w-full bg-black/40 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Save Changes
                </Button>
                <Button onClick={handleCancel} variant="outline" className="border-white/10 text-slate-300 hover:text-white hover:bg-white/5">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Stats Grid + Activity Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Stats */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Posts", value: "342", icon: Camera, color: "text-pink-400", bg: "bg-pink-500/10", change: "+12 this month" },
            { label: "Total Followers", value: "103.9K", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10", change: "+2.4K this month" },
            { label: "Engagement Rate", value: "5.4%", icon: Heart, color: "text-rose-400", bg: "bg-rose-500/10", change: "+0.6% vs last month" },
            { label: "Content Score", value: "92", icon: Star, color: "text-yellow-400", bg: "bg-yellow-500/10", change: "Top 5% of creators" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              className="p-4 rounded-xl bg-[#0f1219] border border-white/5 shadow-lg relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} />
                </div>
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
              <p className="text-[10px] text-emerald-400/70 mt-1">{stat.change}</p>
            </motion.div>
          ))}
        </div>

        {/* Activity Chart */}
        <div className="rounded-xl border border-white/5 bg-[#0f1219] p-5 shadow-lg">
          <h2 className="text-sm font-semibold text-white mb-1">Activity Trend</h2>
          <p className="text-xs text-slate-400 mb-4">Posts & engagement this year</p>
          <div className="h-[140px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ACTIVITY_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="activityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} />
                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} fill="url(#activityGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            {ACTIVITY_DATA.map(d => <span key={d.month}>{d.month}</span>)}
          </div>
        </div>
      </div>

      {/* Connected Platforms */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
          <CardHeader className="p-5 pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold text-white">Connected Platforms</CardTitle>
            <span className="text-[10px] text-slate-500 font-medium">{PLATFORMS.length} platforms</span>
          </CardHeader>
          <CardContent className="p-5 pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PLATFORMS.map((platform, i) => {
                const Icon = platform.icon;
                return (
                  <div key={platform.name} className={`flex items-center gap-3 p-3 rounded-xl bg-white/5 border ${platform.border} hover:bg-white/10 transition-colors`}>
                    <div className={`w-10 h-10 rounded-lg ${platform.bg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${platform.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{platform.name}</p>
                      <p className="text-xs text-slate-400 truncate">{platform.handle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-white">{platform.followers}</p>
                      <p className="text-[10px] text-slate-500">{platform.engagement}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity + Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
            <CardHeader className="p-5 pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold text-white">Recent Activity</CardTitle>
              <Link href="/dashboard/activity" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">View all</Link>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-white/5">
                {RECENT_ACTIVITY.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div key={activity.id} className="p-4 flex items-start gap-4 hover:bg-white/[0.02] transition-colors">
                      <div className={`w-9 h-9 rounded-lg ${activity.bg} flex items-center justify-center flex-shrink-0 border border-white/5`}>
                        <Icon className={`w-4.5 h-4.5 ${activity.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-white truncate">{activity.action}</h4>
                        <p className="text-xs text-slate-400 mt-0.5">{activity.detail}</p>
                      </div>
                      <span className="text-[11px] text-slate-500 flex-shrink-0 hidden sm:block">{activity.time}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Badges */}
        <div>
          <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-sm font-semibold text-white">Achievements</CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-0 space-y-3">
              {BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div key={badge.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className={`w-10 h-10 rounded-full ${badge.bg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${badge.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white">{badge.name}</p>
                      <p className="text-[11px] text-slate-400">{badge.desc}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
