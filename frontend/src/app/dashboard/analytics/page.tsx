"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import { 
  TrendingUp, Users, Heart, MessageCircle, ArrowLeft, 
  Camera, Globe, Hash, Briefcase, Play
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// --- Platform Specific Mock Data ---
const platforms = [
  { id: "instagram", name: "Instagram", icon: Camera, color: "text-pink-500", bg: "bg-pink-500/10", activeBorder: "border-pink-500", chartColor: "#ec4899" },
  { id: "facebook", name: "Facebook", icon: Globe, color: "text-blue-500", bg: "bg-blue-500/10", activeBorder: "border-blue-500", chartColor: "#3b82f6" },
  { id: "twitter", name: "X (Twitter)", icon: Hash, color: "text-slate-300", bg: "bg-slate-300/10", activeBorder: "border-slate-300", chartColor: "#cbd5e1" },
  { id: "linkedin", name: "LinkedIn", icon: Briefcase, color: "text-blue-400", bg: "bg-blue-400/10", activeBorder: "border-blue-400", chartColor: "#60a5fa" },
  { id: "youtube", name: "YouTube", icon: Play, color: "text-red-500", bg: "bg-red-500/10", activeBorder: "border-red-500", chartColor: "#ef4444" },
];

const platformDataStore: Record<string, any> = {
  instagram: {
    metrics: [
      { name: "Total Followers", value: "24.5K", change: "+4.2%", trend: "up", icon: Users },
      { name: "Avg. Engagement Rate", value: "5.2%", change: "+0.8%", trend: "up", icon: TrendingUp },
      { name: "Total Impressions", value: "85.2K", change: "+12%", trend: "up", icon: Users },
      { name: "Audience Growth", value: "+1.2K", change: "+15%", trend: "up", icon: TrendingUp },
    ],
    engagementData: [
      { month: "Jan", likes: 2200, comments: 420, shares: 140 },
      { month: "Feb", likes: 2800, comments: 510, shares: 190 },
      { month: "Mar", likes: 3200, comments: 640, shares: 220 },
      { month: "Apr", likes: 3700, comments: 580, shares: 210 },
      { month: "May", likes: 4100, comments: 730, shares: 330 },
      { month: "Jun", likes: 4800, comments: 850, shares: 380 },
      { month: "Jul", likes: 5200, comments: 900, shares: 420 },
    ],
    audienceData: [
      { age: "18-24", value: 45 },
      { age: "25-34", value: 35 },
      { age: "35-44", value: 12 },
      { age: "45-54", value: 5 },
      { age: "55+", value: 3 },
    ],
    topPosts: [
      { id: 1, content: "5 growth hacks that doubled our engagement rate 📈", likes: 4120, comments: 340, shares: 580 },
      { id: 2, content: "Behind the scenes of our new office!", likes: 3800, comments: 280, shares: 150 },
    ]
  },
  facebook: {
    metrics: [
      { name: "Total Followers", value: "18.2K", change: "+1.2%", trend: "up", icon: Users },
      { name: "Avg. Engagement Rate", value: "3.8%", change: "-0.2%", trend: "down", icon: TrendingUp },
      { name: "Total Impressions", value: "120K", change: "+5%", trend: "up", icon: Users },
      { name: "Audience Growth", value: "+300", change: "-1%", trend: "down", icon: TrendingUp },
    ],
    engagementData: [
      { month: "Jan", likes: 1800, comments: 320, shares: 240 },
      { month: "Feb", likes: 1900, comments: 310, shares: 250 },
      { month: "Mar", likes: 1850, comments: 340, shares: 260 },
      { month: "Apr", likes: 2100, comments: 380, shares: 310 },
      { month: "May", likes: 2000, comments: 350, shares: 280 },
      { month: "Jun", likes: 2200, comments: 390, shares: 320 },
      { month: "Jul", likes: 2300, comments: 410, shares: 340 },
    ],
    audienceData: [
      { age: "18-24", value: 15 },
      { age: "25-34", value: 25 },
      { age: "35-44", value: 30 },
      { age: "45-54", value: 20 },
      { age: "55+", value: 10 },
    ],
    topPosts: [
      { id: 1, content: "Join us for our annual webinar tomorrow!", likes: 1500, comments: 120, shares: 300 },
      { id: 2, content: "Check out our latest product feature.", likes: 1200, comments: 95, shares: 150 },
    ]
  },
  twitter: {
    metrics: [
      { name: "Avg. Engagement Rate", value: "6.1%", change: "+1.2%", trend: "up", icon: TrendingUp },
      { name: "Total Impressions", value: "65.4K", change: "+18%", trend: "up", icon: Users },
      { name: "Total Likes", value: "5.2K", change: "+22%", trend: "up", icon: Heart },
      { name: "Total Replies", value: "1.1K", change: "+15%", trend: "up", icon: MessageCircle },
    ],
    engagementData: [
      { month: "Jan", likes: 500, comments: 100, shares: 200 },
      { month: "Feb", likes: 600, comments: 120, shares: 250 },
      { month: "Mar", likes: 800, comments: 150, shares: 300 },
      { month: "Apr", likes: 750, comments: 140, shares: 280 },
      { month: "May", likes: 950, comments: 200, shares: 400 },
      { month: "Jun", likes: 1100, comments: 220, shares: 450 },
      { month: "Jul", likes: 1300, comments: 250, shares: 500 },
    ],
    audienceData: [
      { age: "18-24", value: 28 },
      { age: "25-34", value: 42 },
      { age: "35-44", value: 20 },
      { age: "45-54", value: 7 },
      { age: "55+", value: 3 },
    ],
    topPosts: [
      { id: 1, content: "🚀 Exciting news about our new AI feature launch!", likes: 2340, comments: 180, shares: 420 },
      { id: 2, content: "Announcing our partnership with global tech leaders", likes: 3200, comments: 290, shares: 640 },
    ]
  },
  linkedin: {
    metrics: [
      { name: "Avg. Engagement Rate", value: "4.3%", change: "+0.5%", trend: "up", icon: TrendingUp },
      { name: "Total Reach", value: "45.6K", change: "+9%", trend: "up", icon: Users },
      { name: "Total Likes", value: "2.4K", change: "+6%", trend: "up", icon: Heart },
      { name: "Total Comments", value: "450", change: "+2%", trend: "up", icon: MessageCircle },
    ],
    engagementData: [
      { month: "Jan", likes: 200, comments: 40, shares: 80 },
      { month: "Feb", likes: 250, comments: 50, shares: 90 },
      { month: "Mar", likes: 300, comments: 60, shares: 110 },
      { month: "Apr", likes: 280, comments: 55, shares: 100 },
      { month: "May", likes: 350, comments: 70, shares: 130 },
      { month: "Jun", likes: 400, comments: 85, shares: 150 },
      { month: "Jul", likes: 450, comments: 90, shares: 180 },
    ],
    audienceData: [
      { age: "18-24", value: 12 },
      { age: "25-34", value: 48 },
      { age: "35-44", value: 25 },
      { age: "45-54", value: 10 },
      { age: "55+", value: 5 },
    ],
    topPosts: [
      { id: 1, content: "Behind the scenes: How we built our design system", likes: 1890, comments: 250, shares: 310 },
      { id: 2, content: "Why we transition to a 4-day work week: Productivity and Employee well-being", likes: 890, comments: 120, shares: 180 },
    ]
  },
  youtube: {
    metrics: [
      { name: "Avg. View Duration", value: "4:12", change: "+0:15", trend: "up", icon: TrendingUp },
      { name: "Total Views", value: "38.2K", change: "+11%", trend: "up", icon: Users },
      { name: "Total Likes", value: "2.1K", change: "+8%", trend: "up", icon: Heart },
      { name: "Total Comments", value: "320", change: "+4%", trend: "up", icon: MessageCircle },
    ],
    engagementData: [
      { month: "Jan", likes: 150, comments: 30, shares: 50 },
      { month: "Feb", likes: 180, comments: 35, shares: 60 },
      { month: "Mar", likes: 220, comments: 45, shares: 75 },
      { month: "Apr", likes: 210, comments: 40, shares: 70 },
      { month: "May", likes: 260, comments: 55, shares: 90 },
      { month: "Jun", likes: 310, comments: 65, shares: 110 },
      { month: "Jul", likes: 350, comments: 70, shares: 130 },
    ],
    audienceData: [
      { age: "18-24", value: 38 },
      { age: "25-34", value: 32 },
      { age: "35-44", value: 18 },
      { age: "45-54", value: 8 },
      { age: "55+", value: 4 },
    ],
    topPosts: [
      { id: 1, content: "AI Tools in 2026 – Full Guide", likes: 1500, comments: 210, shares: 120 },
      { id: 2, content: "How we built SocialPulse AI: vlog", likes: 980, comments: 110, shares: 80 },
    ]
  }
};

const PIE_COLORS = ["#3b82f6", "#a855f7", "#10b981", "#f59e0b", "#ef4444"];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08 } }),
};

export default function AnalyticsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>("instagram");
  const [dateRange, setDateRange] = useState<string>("30d");

  const currentData = platformDataStore[selectedPlatform];
  const platformInfo = platforms.find(p => p.id === selectedPlatform)!;

  return (
    <div className="space-y-6 pb-10">
      
      {/* Back Button */}
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div>
        <motion.h1 className="text-3xl font-bold tracking-tight text-white" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          Analytics & Reports
        </motion.h1>
        <motion.p className="text-slate-400 mt-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          Deep dive into platform-specific audience and content performance.
        </motion.p>
      </div>

      {/* Platform Selector Tabs */}
      <div className="flex flex-wrap gap-3 py-2">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          const isSelected = selectedPlatform === platform.id;
          return (
            <button
              key={platform.id}
              onClick={() => setSelectedPlatform(platform.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                isSelected 
                  ? `bg-white/10 ${platform.activeBorder} text-white shadow-lg` 
                  : `bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200`
              }`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? platform.color : 'text-slate-500'}`} />
              {platform.name}
            </button>
          );
        })}
        <div className="ml-auto flex items-center gap-3">
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-white/5 border border-white/10 text-slate-300 text-sm rounded-xl px-4 py-2 outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Year to Date</option>
          </select>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedPlatform}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentData.metrics.map((m: any, i: number) => {
              const Icon = m.icon;
              return (
                <Card key={m.name} className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg relative overflow-hidden">
                  <CardHeader className="flex flex-row items-center justify-between pb-2 p-5 z-10 relative">
                    <CardTitle className="text-sm font-medium text-slate-400">{m.name}</CardTitle>
                    <Icon className="w-5 h-5 text-slate-500" />
                  </CardHeader>
                  <CardContent className="p-5 pt-0 z-10 relative">
                    <div className="text-3xl font-bold text-white">{m.value}</div>
                    <p className={`text-xs mt-2 ${m.trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {m.change} vs last month
                    </p>
                  </CardContent>
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
                    <div className="h-full opacity-70" style={{ backgroundColor: platformInfo.chartColor, width: '100%' }}></div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Engagement Chart */}
            <div className="col-span-1 lg:col-span-2 rounded-xl border border-white/5 bg-[#0f1219] p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-white mb-1">Engagement Analytics</h2>
              <p className="text-sm text-slate-400 mb-6">Likes, comments, and shares over time for {platformInfo.name}</p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={currentData.engagementData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                    <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                    <Legend wrapperStyle={{ color: '#94a3b8', fontSize: '12px' }} />
                    <Bar dataKey="likes" fill={platformInfo.chartColor} radius={[4, 4, 0, 0]} name="Likes" />
                    <Bar dataKey="comments" fill="#a855f7" radius={[4, 4, 0, 0]} name="Comments" />
                    <Bar dataKey="shares" fill="#10b981" radius={[4, 4, 0, 0]} name="Shares" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Audience Age */}
            <div className="col-span-1 rounded-xl border border-white/5 bg-[#0f1219] p-6 shadow-lg flex flex-col">
              <h2 className="text-lg font-semibold text-white mb-1">Audience Demographics</h2>
              <p className="text-sm text-slate-400 mb-4">Age group distribution</p>
              <div className="h-[220px] mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={currentData.audienceData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                      {currentData.audienceData.map((_: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-auto space-y-2">
                {currentData.audienceData.map((d: any, i: number) => (
                  <div key={d.age} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: PIE_COLORS[i] }} />
                      <span className="text-slate-400">Age {d.age}</span>
                    </div>
                    <span className="text-white font-medium">{d.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Follower Growth Area Chart */}
            <div className="rounded-xl border border-white/5 bg-[#0f1219] p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-white mb-1">Performance Trends</h2>
              <p className="text-sm text-slate-400 mb-6">Overall engagement growth over 7 months</p>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={currentData.engagementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id={`gradLine-${selectedPlatform}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={platformInfo.chartColor} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={platformInfo.chartColor} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                    <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} />
                    <Area type="monotone" dataKey="likes" stroke={platformInfo.chartColor} strokeWidth={2} fill={`url(#gradLine-${selectedPlatform})`} name="Likes" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Posts */}
            <div className="rounded-xl border border-white/5 bg-[#0f1219] p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-white mb-6">Top Performing Posts on {platformInfo.name}</h2>
              <div className="space-y-4">
                {currentData.topPosts.map((post: any) => (
                  <div key={post.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white line-clamp-2 leading-relaxed">{post.content}</p>
                    </div>
                    <div className="flex gap-4 text-xs text-slate-400 flex-shrink-0">
                      <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-rose-400" />{post.likes.toLocaleString()}</span>
                      <span className="flex items-center gap-1.5"><MessageCircle className="w-4 h-4 text-blue-400" />{post.comments}</span>
                      <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-emerald-400" />{post.shares}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

    </div>
  );
}
