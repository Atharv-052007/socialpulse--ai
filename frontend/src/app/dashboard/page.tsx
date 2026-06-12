"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  Heart, 
  Eye, 
  Share2, 
  ArrowUpRight, 
  ArrowDownRight,
  Camera,
  Globe,
  Hash,
  Briefcase,
  Play,
  Clock,
  Sparkles,
  Image as ImageIcon,
  FileText,
  MessageSquare,
  BarChart3,
  CalendarDays
} from "lucide-react";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

// --- Mock Data ---
const kpiStats = [
  { name: "Total Followers", value: "263.1K", change: "+12.5%", trend: "up", icon: Users, color: "from-indigo-500 to-purple-500", shadow: "shadow-indigo-500/20" },
  { name: "Total Engagement", value: "25.4K", change: "+5.2%", trend: "up", icon: Heart, color: "from-rose-500 to-pink-500", shadow: "shadow-rose-500/20" },
  { name: "Total Reach", value: "520K", change: "+18.3%", trend: "up", icon: Eye, color: "from-blue-500 to-cyan-500", shadow: "shadow-blue-500/20" },
  { name: "Total Impressions", value: "1.2M", change: "+21.4%", trend: "up", icon: Share2, color: "from-amber-500 to-orange-500", shadow: "shadow-amber-500/20" },
];

const combinedAnalyticsDataDaily = [
  { name: "Jun 1", Followers: 200, Reach: 140, Growth: 60, Engagement: 80, Impressions: 50 },
  { name: "Jun 2", Followers: 205, Reach: 145, Growth: 62, Engagement: 82, Impressions: 52 },
  { name: "Jun 3", Followers: 215, Reach: 155, Growth: 65, Engagement: 85, Impressions: 55 },
  { name: "Jun 4", Followers: 230, Reach: 170, Growth: 68, Engagement: 87, Impressions: 58 },
  { name: "Jun 5", Followers: 250, Reach: 190, Growth: 72, Engagement: 92, Impressions: 62 },
  { name: "Jun 6", Followers: 320, Reach: 240, Growth: 95, Engagement: 110, Impressions: 85 }, // Spike
  { name: "Jun 7", Followers: 330, Reach: 245, Growth: 97, Engagement: 112, Impressions: 87 },
  { name: "Jun 8", Followers: 335, Reach: 250, Growth: 98, Engagement: 115, Impressions: 88 },
  { name: "Jun 9", Followers: 340, Reach: 255, Growth: 100, Engagement: 118, Impressions: 90 },
  { name: "Jun 10", Followers: 342, Reach: 258, Growth: 102, Engagement: 120, Impressions: 92 },
  { name: "Jun 11", Followers: 345, Reach: 260, Growth: 105, Engagement: 122, Impressions: 95 },
];

const combinedAnalyticsDataWeekly = [
  { name: "Week 1", Followers: 200, Reach: 140, Growth: 60, Engagement: 80, Impressions: 50 },
  { name: "Week 2", Followers: 250, Reach: 190, Growth: 72, Engagement: 92, Impressions: 62 },
  { name: "Week 3", Followers: 335, Reach: 250, Growth: 98, Engagement: 115, Impressions: 88 },
  { name: "Week 4", Followers: 345, Reach: 260, Growth: 105, Engagement: 122, Impressions: 95 },
];

const combinedAnalyticsDataMonthly = [
  { name: "Jan", Followers: 120, Reach: 90, Growth: 30, Engagement: 50, Impressions: 30 },
  { name: "Feb", Followers: 150, Reach: 110, Growth: 40, Engagement: 60, Impressions: 40 },
  { name: "Mar", Followers: 200, Reach: 140, Growth: 60, Engagement: 80, Impressions: 50 },
  { name: "Apr", Followers: 250, Reach: 190, Growth: 72, Engagement: 92, Impressions: 62 },
  { name: "May", Followers: 300, Reach: 230, Growth: 85, Engagement: 105, Impressions: 80 },
  { name: "Jun", Followers: 345, Reach: 260, Growth: 105, Engagement: 122, Impressions: 95 },
];


const platformOverview = [
  { 
    platform: "Instagram", handle: "@yourusername", icon: Camera, color: "text-pink-500", bg: "bg-pink-500/10",
    followers: "102K", fChange: "+8.4%", engagement: "4.2K", eChange: "+6.1%", reach: "85.2K", rChange: "+10.3%",
    sparkline: [20, 25, 22, 30, 28, 35, 40]
  },
  { 
    platform: "Facebook", handle: "/yourpage", icon: Globe, color: "text-blue-500", bg: "bg-blue-500/10",
    followers: "85.1K", fChange: "+7.1%", engagement: "3.8K", eChange: "+4.2%", reach: "120K", rChange: "+12.5%",
    sparkline: [30, 32, 35, 33, 38, 42, 45]
  },
  { 
    platform: "X (Twitter)", handle: "@yourusername", icon: Hash, color: "text-slate-200", bg: "bg-slate-200/10",
    followers: "42.3K", fChange: "+5.3%", engagement: "1.9K", eChange: "+3.7%", reach: "65.4K", rChange: "+8.2%",
    sparkline: [15, 18, 16, 22, 20, 25, 28]
  },
  { 
    platform: "LinkedIn", handle: "/company", icon: Briefcase, color: "text-blue-400", bg: "bg-blue-400/10",
    followers: "23.4K", fChange: "+6.8%", engagement: "1.2K", eChange: "+4.3%", reach: "45.6K", rChange: "+9.1%",
    sparkline: [10, 12, 11, 15, 18, 22, 25]
  },
  { 
    platform: "YouTube", handle: "/yourchannel", icon: Play, color: "text-red-500", bg: "bg-red-500/10",
    followers: "10.3K", fChange: "+9.2%", engagement: "1.0K", eChange: "+5.6%", reach: "38.2K", rChange: "+11.2%",
    sparkline: [5, 6, 8, 7, 10, 12, 15]
  },
];

const engagementOverviewData = [
  { name: "Jun 1", Engagement: 4500 },
  { name: "Jun 2", Engagement: 4800 },
  { name: "Jun 3", Engagement: 4200 },
  { name: "Jun 4", Engagement: 5100 },
  { name: "Jun 5", Engagement: 4900 },
  { name: "Jun 6", Engagement: 7600 },
  { name: "Jun 7", Engagement: 5400 },
  { name: "Jun 8", Engagement: 6100 },
  { name: "Jun 9", Engagement: 5800 },
  { name: "Jun 10", Engagement: 6300 },
  { name: "Jun 11", Engagement: 6500 },
];

const topPerformingContent = [
  { id: 1, title: "10 AI Tools to scale design workflow", platform: "Instagram", icon: Camera, color: "text-pink-500", bg: "bg-pink-500/10", date: "Jun 8, 2026 10:00 AM", likes: "1.2K", comments: "156", shares: "89", reach: "12.4K" },
  { id: 2, title: "Productivity tips that actually work", platform: "Facebook", icon: Globe, color: "text-blue-500", bg: "bg-blue-500/10", date: "Jun 6, 2026 02:30 PM", likes: "980", comments: "112", shares: "45", reach: "9.8K" },
  { id: 3, title: "AI Tools in 2026 – Full Guide", platform: "YouTube", icon: Play, color: "text-red-500", bg: "bg-red-500/10", date: "Jun 5, 2026 05:00 PM", likes: "1.5K", comments: "210", shares: "120", reach: "15.2K" },
];

const upcomingPosts = [
  { id: 1, title: "New AI features announcement", platform: "Instagram", icon: Camera, color: "text-pink-500", bg: "bg-pink-500/10", date: "Jun 12, 2026 11:00 AM", status: "Scheduled" },
  { id: 2, title: "LinkedIn growth strategies", platform: "LinkedIn", icon: Briefcase, color: "text-blue-400", bg: "bg-blue-400/10", date: "Jun 13, 2026 09:30 AM", status: "Scheduled" },
  { id: 3, title: "Quick tips thread", platform: "X (Twitter)", icon: Hash, color: "text-slate-200", bg: "bg-slate-200/10", date: "Jun 14, 2026 03:00 PM", status: "Scheduled" },
  { id: 4, title: "Weekly AI news roundup", platform: "YouTube", icon: Play, color: "text-red-500", bg: "bg-red-500/10", date: "Jun 15, 2026 04:30 PM", status: "Draft", draft: true },
];

const recentActivity = [
  { id: 1, action: "AI Caption generated", detail: "For Instagram post", time: "2 min ago", icon: Sparkles, color: "text-purple-400", bg: "bg-purple-500/10" },
  { id: 2, action: "Post scheduled", detail: "LinkedIn post scheduled", time: "15 min ago", icon: CalendarDays, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { id: 3, action: "Report generated", detail: "Monthly analytics report", time: "1 hour ago", icon: FileText, color: "text-amber-400", bg: "bg-amber-500/10" },
  { id: 4, action: "Competitor analyzed", detail: "Analysis completed", time: "3 hours ago", icon: Users, color: "text-orange-400", bg: "bg-orange-500/10" },
  { id: 5, action: "Content idea generated", detail: "5 ideas created", time: "5 hours ago", icon: ImageIcon, color: "text-indigo-400", bg: "bg-indigo-500/10" },
];

export default function DashboardPage() {
  const [analyticsPeriod, setAnalyticsPeriod] = useState("Daily");
  const [engagementPeriod, setEngagementPeriod] = useState("Weekly");

  const getAnalyticsData = () => {
    if (analyticsPeriod === "Weekly") return combinedAnalyticsDataWeekly;
    if (analyticsPeriod === "Monthly") return combinedAnalyticsDataMonthly;
    return combinedAnalyticsDataDaily;
  };

  return (
    <div className="space-y-6 pb-10">
      
      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="bg-[#0f1219] border-white/5 rounded-xl overflow-hidden relative shadow-lg">
              <CardContent className="p-5 relative z-10 flex flex-col justify-between h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 ${stat.shadow}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-slate-400">{stat.name}</span>
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="flex items-center text-xs font-semibold text-emerald-400 mb-1">
                    <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                    {stat.change}
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 mt-2">Across 5 channels</p>
              </CardContent>
              {/* Bottom Glow Line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
                <div className={`h-full bg-gradient-to-r ${stat.color} opacity-70`}></div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Analytics & Platform Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Combined Analytics Overview */}
        <Card className="lg:col-span-7 bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
          <CardHeader className="p-5 pb-0 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-sm font-semibold text-white">Combined Analytics Overview</CardTitle>
              <p className="text-[11px] text-slate-400 mt-1">Track key metrics across all your social media platforms</p>
            </div>
            <div className="flex bg-white/5 rounded-md p-0.5">
              <button 
                onClick={() => setAnalyticsPeriod('Daily')}
                className={`text-[10px] px-2 py-1 rounded ${analyticsPeriod === 'Daily' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Daily
              </button>
              <button 
                onClick={() => setAnalyticsPeriod('Weekly')}
                className={`text-[10px] px-2 py-1 rounded ${analyticsPeriod === 'Weekly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Weekly
              </button>
              <button 
                onClick={() => setAnalyticsPeriod('Monthly')}
                className={`text-[10px] px-2 py-1 rounded ${analyticsPeriod === 'Monthly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Monthly
              </button>
            </div>
          </CardHeader>
          <CardContent className="p-5 pt-4">
            {/* Custom Legend */}
            <div className="flex items-center gap-4 mb-4 text-[11px] text-slate-300">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/5"><div className="w-2 h-2 rounded-full bg-purple-500"></div>Followers</div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded"><div className="w-2 h-2 rounded-full bg-blue-500"></div>Reach</div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded"><div className="w-2 h-2 rounded-full bg-cyan-400"></div>Growth</div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded"><div className="w-2 h-2 rounded-full bg-orange-400"></div>Engagement</div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded"><div className="w-2 h-2 rounded-full bg-emerald-400"></div>Impressions</div>
            </div>
            
            <div className="h-[250px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getAnalyticsData()} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}K`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="Followers" stroke="#a855f7" strokeWidth={2} dot={{ r: 3, fill: '#a855f7' }} />
                  <Line type="monotone" dataKey="Reach" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3, fill: '#3b82f6' }} />
                  <Line type="monotone" dataKey="Growth" stroke="#22d3ee" strokeWidth={2} dot={{ r: 3, fill: '#22d3ee' }} />
                  <Line type="monotone" dataKey="Engagement" stroke="#fb923c" strokeWidth={2} dot={{ r: 3, fill: '#fb923c' }} />
                  <Line type="monotone" dataKey="Impressions" stroke="#34d399" strokeWidth={2} dot={{ r: 3, fill: '#34d399' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Platform Overview */}
        <Card className="lg:col-span-5 bg-[#0f1219] border-white/5 rounded-xl shadow-lg flex flex-col">
          <CardHeader className="p-5 pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold text-white">Platform Overview</CardTitle>
            <Link href="/dashboard/analytics" className="text-[11px] text-indigo-400 hover:text-indigo-300">View all analytics →</Link>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <div className="divide-y divide-white/5">
              {platformOverview.map((item, idx) => (
                <div key={idx} className="p-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors">
                  <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 border border-white/5`}>
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className="flex-1 grid grid-cols-4 items-center">
                    <div className="col-span-1 min-w-[90px]">
                      <p className="text-sm font-semibold text-white">{item.platform}</p>
                      <p className="text-[10px] text-slate-500">{item.handle}</p>
                    </div>
                    <div className="col-span-1 text-center">
                      <p className="text-[10px] text-slate-500 mb-0.5">Followers</p>
                      <p className="text-xs font-semibold text-white">{item.followers}</p>
                      <p className="text-[9px] text-emerald-400">{item.fChange}</p>
                    </div>
                    <div className="col-span-1 text-center">
                      <p className="text-[10px] text-slate-500 mb-0.5">Engagement</p>
                      <p className="text-xs font-semibold text-white">{item.engagement}</p>
                      <p className="text-[9px] text-emerald-400">{item.eChange}</p>
                    </div>
                    <div className="col-span-1 text-center">
                      <p className="text-[10px] text-slate-500 mb-0.5">Reach</p>
                      <p className="text-xs font-semibold text-white">{item.reach}</p>
                      <p className="text-[9px] text-emerald-400">{item.rChange}</p>
                    </div>
                  </div>
                  <div className="w-16 h-8 ml-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={item.sparkline.map((v, i) => ({ value: v, index: i }))}>
                        <Line type="monotone" dataKey="value" stroke={idx % 2 === 0 ? "#a855f7" : "#3b82f6"} strokeWidth={1.5} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Bottom Grids Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Engagement Overview */}
        <Card className="lg:col-span-3 bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
          <CardHeader className="p-5 pb-0 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-sm font-semibold text-white">Engagement Overview</CardTitle>
              <p className="text-[10px] text-slate-400 mt-1">Track engagement metrics over time</p>
            </div>
            <div className="flex bg-white/5 rounded-md p-0.5">
              <button 
                onClick={() => setEngagementPeriod('Weekly')}
                className={`text-[10px] px-2 py-1 rounded ${engagementPeriod === 'Weekly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Weekly
              </button>
              <button 
                onClick={() => setEngagementPeriod('Monthly')}
                className={`text-[10px] px-2 py-1 rounded ${engagementPeriod === 'Monthly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Monthly
              </button>
            </div>
          </CardHeader>
          <CardContent className="p-5 pt-6 h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementOverviewData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={9} tickLine={false} axisLine={false} tickFormatter={(val) => val >= 1000 ? `${val/1000}K` : val} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '11px' }}
                />
                <Bar dataKey="Engagement" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Performing Content */}
        <Card className="lg:col-span-5 bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
          <CardHeader className="p-5 pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold text-white">Top Performing Content</CardTitle>
            <Link href="/dashboard/content" className="text-[11px] text-indigo-400 hover:text-indigo-300">View all →</Link>
          </CardHeader>
          <CardContent className="p-5 pt-0 space-y-4">
            {topPerformingContent.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-slate-800 flex-shrink-0 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
                    <ImageIcon className="w-5 h-5 text-indigo-300 opacity-50" />
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-tl-lg ${item.bg} flex items-center justify-center`}>
                    <item.icon className={`w-3 h-3 ${item.color}`} />
                  </div>
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-semibold text-white truncate">{item.title}</h4>
                    <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-500">
                      <Clock className="w-3 h-3" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-rose-400" /> Likes {item.likes}</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3 text-blue-400" /> Comments {item.comments}</span>
                    <span className="flex items-center gap-1"><Share2 className="w-3 h-3 text-emerald-400" /> Shares {item.shares}</span>
                    <span className="ml-auto font-medium text-slate-300">Reach {item.reach}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Posts */}
        <Card className="lg:col-span-4 bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
          <CardHeader className="p-5 pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold text-white">Upcoming Posts</CardTitle>
            <Link href="/dashboard/calendar" className="text-[11px] text-indigo-400 hover:text-indigo-300">View calendar →</Link>
          </CardHeader>
          <CardContent className="p-5 pt-0 space-y-3">
            {upcomingPosts.map((post) => (
              <div key={post.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <div className={`w-8 h-8 rounded-lg ${post.bg} flex items-center justify-center flex-shrink-0`}>
                  <post.icon className={`w-4 h-4 ${post.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-white truncate">{post.title}</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">{post.date}</p>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${post.draft ? 'bg-white/10 text-slate-300' : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/20'}`}>
                  {post.status}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>

      {/* Recent Activity Horizontal Scroll */}
      <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
        <CardHeader className="p-5 pb-3 flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <CardTitle className="text-sm font-semibold text-white">Recent Activity</CardTitle>
          </div>
          <Link href="/dashboard/activity" className="text-[11px] text-indigo-400 hover:text-indigo-300">View all activity →</Link>
        </CardHeader>
        <CardContent className="p-5 pt-0">
          <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 min-w-[220px] p-3 rounded-xl bg-white/5 border border-white/5 flex-shrink-0">
                <div className={`w-8 h-8 rounded-lg ${activity.bg} flex items-center justify-center flex-shrink-0`}>
                  <activity.icon className={`w-4 h-4 ${activity.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[11px] font-semibold text-white truncate">{activity.action}</h4>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-[9px] text-slate-400 truncate max-w-[100px]">{activity.detail}</p>
                    <p className="text-[9px] text-slate-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Small custom CSS for scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); rounded-full; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
      `}} />
    </div>
  );
}
