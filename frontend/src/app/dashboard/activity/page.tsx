"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { 
  Sparkles,
  CalendarDays,
  FileText,
  Users,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  ArrowLeft
} from "lucide-react";

const allActivity = [
  { id: 1, action: "AI Caption generated", detail: "For Instagram post: '10 tips for better design'", time: "2 min ago", icon: Sparkles, color: "text-purple-400", bg: "bg-purple-500/10", status: "Success" },
  { id: 2, action: "Post scheduled", detail: "LinkedIn post scheduled for Jun 14, 2026", time: "15 min ago", icon: CalendarDays, color: "text-emerald-400", bg: "bg-emerald-500/10", status: "Success" },
  { id: 3, action: "Report generated", detail: "Monthly analytics report for May 2026", time: "1 hour ago", icon: FileText, color: "text-amber-400", bg: "bg-amber-500/10", status: "Success" },
  { id: 4, action: "Competitor analyzed", detail: "Analysis completed for Top 3 competitors", time: "3 hours ago", icon: Users, color: "text-orange-400", bg: "bg-orange-500/10", status: "Success" },
  { id: 5, action: "Content idea generated", detail: "5 ideas created for YouTube Shorts", time: "5 hours ago", icon: ImageIcon, color: "text-indigo-400", bg: "bg-indigo-500/10", status: "Success" },
  { id: 6, action: "Account Sync Failed", detail: "Could not sync data with X (Twitter) API", time: "Yesterday", icon: AlertCircle, color: "text-rose-400", bg: "bg-rose-500/10", status: "Failed" },
  { id: 7, action: "System Update", detail: "Dashboard successfully updated to v2.1", time: "Yesterday", icon: CheckCircle2, color: "text-blue-400", bg: "bg-blue-500/10", status: "Success" },
  { id: 8, action: "AI Hashtags generated", detail: "For Facebook post: 'Company Retreat'", time: "2 days ago", icon: Sparkles, color: "text-purple-400", bg: "bg-purple-500/10", status: "Success" },
];

export default function ActivityPage() {
  return (
    <div className="space-y-6 pb-10">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>
      
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">All Activity</h1>
        <p className="text-slate-400 mt-1">A complete log of all actions and events across your SocialPulse AI account.</p>
      </div>

      <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg">
        <CardHeader className="p-5 pb-3 border-b border-white/5">
          <CardTitle className="text-sm font-semibold text-white">Activity Log</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-white/5">
            {allActivity.map((activity) => (
              <div key={activity.id} className="p-4 flex items-start sm:items-center gap-4 hover:bg-white/[0.02] transition-colors flex-col sm:flex-row">
                <div className={`w-10 h-10 rounded-xl ${activity.bg} flex items-center justify-center flex-shrink-0 border border-white/5`}>
                  <activity.icon className={`w-5 h-5 ${activity.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate">{activity.action}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{activity.detail}</p>
                </div>
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-2 sm:mt-0 gap-2 sm:gap-1">
                  <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${activity.status === 'Success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                    {activity.status}
                  </span>
                  <span className="text-[11px] text-slate-500">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
