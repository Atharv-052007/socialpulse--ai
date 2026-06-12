"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  FileText, Download, FileJson, FileSpreadsheet, Plus, 
  Calendar, Clock, Filter, MoreHorizontal, CheckCircle2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Report = {
  id: string;
  name: string;
  type: "Monthly" | "Weekly" | "Custom";
  date: string;
  size: string;
  status: "Ready" | "Processing";
};

const MOCK_REPORTS: Report[] = [
  { id: "1", name: "May 2026 - Comprehensive Review", type: "Monthly", date: "Jun 1, 2026", size: "2.4 MB", status: "Ready" },
  { id: "2", name: "Week 24 Performance", type: "Weekly", date: "Jun 14, 2026", size: "1.1 MB", status: "Ready" },
  { id: "3", name: "Q2 Instagram Campaign Analysis", type: "Custom", date: "Jun 10, 2026", size: "3.5 MB", status: "Ready" },
  { id: "4", name: "Competitor Benchmark - Tech Sector", type: "Custom", date: "Jun 15, 2026", size: "--", status: "Processing" },
  { id: "5", name: "April 2026 - Comprehensive Review", type: "Monthly", date: "May 1, 2026", size: "2.2 MB", status: "Ready" },
  { id: "6", name: "Week 23 Performance", type: "Weekly", date: "Jun 7, 2026", size: "1.0 MB", status: "Ready" },
];

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState<"All" | "Monthly" | "Weekly" | "Custom">("All");

  const filteredReports = activeTab === "All" ? MOCK_REPORTS : MOCK_REPORTS.filter(r => r.type === activeTab);

  return (
    <div className="space-y-6 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <motion.h1 className="text-3xl font-bold tracking-tight text-white" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            Reports Dashboard
          </motion.h1>
          <motion.p className="text-slate-400 mt-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            Generate, view, and export your analytics reports.
          </motion.p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
          <Plus className="w-4 h-4 mr-2" /> Generate New Report
        </Button>
      </div>

      {/* Quick Export Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {[
          { title: "Monthly Overview", desc: "Complete performance metrics for last month", icon: Calendar, color: "text-indigo-400", bg: "bg-indigo-500/10" },
          { title: "Weekly Snapshot", desc: "Quick highlights from the past 7 days", icon: Clock, color: "text-emerald-400", bg: "bg-emerald-500/10" },
          { title: "Custom Export", desc: "Select specific metrics, dates, and platforms", icon: Filter, color: "text-rose-400", bg: "bg-rose-500/10" },
        ].map((item, i) => (
          <motion.div 
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl border border-white/5 bg-[#0f1219] hover:bg-white/[0.02] transition-colors relative group cursor-pointer shadow-lg"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.bg}`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
            <p className="text-sm text-slate-400 mb-6">{item.desc}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1 bg-transparent border-white/10 text-slate-300 hover:text-white hover:bg-white/5">
                <FileText className="w-3.5 h-3.5 mr-1.5" /> PDF
              </Button>
              <Button size="sm" variant="outline" className="flex-1 bg-transparent border-white/10 text-slate-300 hover:text-white hover:bg-white/5">
                <FileSpreadsheet className="w-3.5 h-3.5 mr-1.5" /> CSV
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Report History */}
      <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg mt-6">
        <CardHeader className="border-b border-white/5 pb-4 flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-white">Report History</CardTitle>
          <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
            {["All", "Monthly", "Weekly", "Custom"].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.02]">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Report Name</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Generated On</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{report.name}</p>
                          <p className="text-xs text-slate-500">{report.size}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-300">{report.type}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-300">{report.date}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {report.status === "Ready" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" /> Ready
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" /> Processing
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-white" disabled={report.status !== "Ready"}>
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-white">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
