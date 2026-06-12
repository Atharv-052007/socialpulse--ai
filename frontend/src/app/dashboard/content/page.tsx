"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft,
  Camera,
  Globe,
  Hash,
  Briefcase,
  Play,
  Heart,
  MessageSquare,
  Share2,
  Clock,
  Image as ImageIcon
} from "lucide-react";

const allContent = [
  { id: 1, title: "10 AI Tools to scale design workflow", platform: "Instagram", icon: Camera, color: "text-pink-500", bg: "bg-pink-500/10", date: "Jun 8, 2026 10:00 AM", likes: "1.2K", comments: "156", shares: "89", reach: "12.4K" },
  { id: 2, title: "Productivity tips that actually work", platform: "Facebook", icon: Globe, color: "text-blue-500", bg: "bg-blue-500/10", date: "Jun 6, 2026 02:30 PM", likes: "980", comments: "112", shares: "45", reach: "9.8K" },
  { id: 3, title: "AI Tools in 2026 – Full Guide", platform: "YouTube", icon: Play, color: "text-red-500", bg: "bg-red-500/10", date: "Jun 5, 2026 05:00 PM", likes: "1.5K", comments: "210", shares: "120", reach: "15.2K" },
  { id: 4, title: "Next.js 16 is officially live (Thread)", platform: "X (Twitter)", icon: Hash, color: "text-slate-300", bg: "bg-slate-300/10", date: "Jun 4, 2026 09:15 AM", likes: "2.4K", comments: "340", shares: "850", reach: "65.2K" },
  { id: 5, title: "Why we transition to a 4-day work week", platform: "LinkedIn", icon: Briefcase, color: "text-blue-400", bg: "bg-blue-400/10", date: "Jun 2, 2026 11:30 AM", likes: "890", comments: "145", shares: "65", reach: "18.1K" },
  { id: 6, title: "Our latest design system updates", platform: "Instagram", icon: Camera, color: "text-pink-500", bg: "bg-pink-500/10", date: "May 28, 2026 04:00 PM", likes: "1.1K", comments: "130", shares: "50", reach: "11.2K" },
  { id: 7, title: "Weekly Roundup: Top Tech News", platform: "Facebook", icon: Globe, color: "text-blue-500", bg: "bg-blue-500/10", date: "May 25, 2026 10:00 AM", likes: "850", comments: "90", shares: "35", reach: "8.5K" },
];

export default function ContentPage() {
  return (
    <div className="space-y-6 pb-10">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>
      
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">All Performing Content</h1>
        <p className="text-slate-400 mt-1">A comprehensive view of how your posts are performing across platforms.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allContent.map((item) => (
          <Card key={item.id} className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg hover:border-white/10 transition-all flex flex-col">
            <CardHeader className="p-5 pb-3">
              <div className="flex justify-between items-start mb-3">
                <div className={`px-2 py-1 rounded-md text-[10px] font-semibold flex items-center gap-1.5 ${item.bg} ${item.color} border border-white/5`}>
                  <item.icon className="w-3 h-3" />
                  {item.platform}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                  <Clock className="w-3 h-3" />
                  {item.date}
                </div>
              </div>
              <CardTitle className="text-sm font-semibold text-white leading-relaxed line-clamp-2">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-0 mt-auto">
              <div className="w-full h-32 rounded-lg bg-slate-800/50 mb-4 flex items-center justify-center border border-white/5">
                <ImageIcon className="w-8 h-8 text-slate-600" />
              </div>
              <div className="grid grid-cols-4 gap-2 pt-3 border-t border-white/5">
                <div className="text-center">
                  <Heart className="w-4 h-4 text-rose-400 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-white">{item.likes}</p>
                </div>
                <div className="text-center">
                  <MessageSquare className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-white">{item.comments}</p>
                </div>
                <div className="text-center">
                  <Share2 className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-white">{item.shares}</p>
                </div>
                <div className="text-center border-l border-white/10">
                  <p className="text-[10px] text-slate-500 mb-0.5">Reach</p>
                  <p className="text-xs font-semibold text-indigo-300">{item.reach}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
