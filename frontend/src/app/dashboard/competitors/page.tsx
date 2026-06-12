"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Search, Users, Heart, Hash, AlertTriangle, CheckCircle } from "lucide-react";
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip
} from "recharts";

interface Competitor {
  name: string;
  handle: string;
  followers: string;
  engagement: string;
  postsPerWeek: number;
  topContent: string;
  trend: "up" | "down";
  score: number;
}

const competitorsData: Competitor[] = [
  { name: "ContentKing", handle: "@contentkingpro", followers: "482K", engagement: "6.2%", postsPerWeek: 12, topContent: "Video Tutorials & How-tos", trend: "up", score: 87 },
  { name: "SocialAce", handle: "@socialace_hq", followers: "218K", engagement: "4.1%", postsPerWeek: 8, topContent: "Industry News & Analysis", trend: "up", score: 72 },
  { name: "ViralhQ", handle: "@viralhq", followers: "133K", engagement: "2.8%", postsPerWeek: 5, topContent: "Memes & Trending Topics", trend: "down", score: 55 },
];

const radarData = [
  { metric: "Followers", ContentKing: 90, SocialAce: 55, ViralhQ: 40, You: 65 },
  { metric: "Engagement", ContentKing: 80, SocialAce: 60, ViralhQ: 45, You: 70 },
  { metric: "Post Frequency", ContentKing: 85, SocialAce: 65, ViralhQ: 35, You: 55 },
  { metric: "Content Quality", ContentKing: 75, SocialAce: 70, ViralhQ: 50, You: 80 },
  { metric: "Growth Rate", ContentKing: 88, SocialAce: 60, ViralhQ: 30, You: 72 },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1 } }),
};

export default function CompetitorsPage() {
  const [query, setQuery] = useState("");

  const filtered = competitorsData.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.handle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-10">
      <div>
        <motion.h1 className="text-3xl font-bold tracking-tight text-white" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          Competitor Analysis
        </motion.h1>
        <motion.p className="text-slate-400 mt-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          Benchmark against competitors and discover winning strategies.
        </motion.p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-500" />
        <Input placeholder="Search competitors..." value={query} onChange={e => setQuery(e.target.value)}
          className="bg-white/5 border-white/10 text-white pl-9 focus-visible:ring-blue-500" />
      </div>

      {/* Competitor Cards */}
      <div className="grid grid-cols-1 gap-6">
        {filtered.map((c, i) => (
          <motion.div key={c.name} custom={i} initial="hidden" animate="visible" variants={cardVariants}>
            <Card className="bg-white/5 border-white/10 backdrop-blur-md hover:bg-white/10 transition-all shadow-xl">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  {/* Identity */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20 flex-shrink-0">
                      {c.name[0]}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg">{c.name}</h3>
                      <p className="text-slate-400 text-sm">{c.handle}</p>
                      <div className={`flex items-center gap-1 text-xs mt-1 font-medium ${c.trend === "up" ? "text-emerald-400" : "text-rose-400"}`}>
                        {c.trend === "up" ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        {c.trend === "up" ? "Growing" : "Declining"}
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-2">
                    <div className="text-center p-3 rounded-xl bg-white/5 border border-white/5">
                      <Users className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                      <p className="text-white font-bold text-lg">{c.followers}</p>
                      <p className="text-slate-500 text-xs">Followers</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-white/5 border border-white/5">
                      <Heart className="w-4 h-4 text-pink-400 mx-auto mb-1" />
                      <p className="text-white font-bold text-lg">{c.engagement}</p>
                      <p className="text-slate-500 text-xs">Engagement</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-white/5 border border-white/5">
                      <Hash className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                      <p className="text-white font-bold text-lg">{c.postsPerWeek}</p>
                      <p className="text-slate-500 text-xs">Posts/Week</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className={`text-2xl font-bold mb-0.5 ${c.score >= 75 ? "text-emerald-400" : c.score >= 55 ? "text-yellow-400" : "text-rose-400"}`}>
                        {c.score}
                      </div>
                      <p className="text-slate-500 text-xs">Score</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/5 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs text-slate-500">Top Content: </span>
                    <span className="text-sm text-white">{c.topContent}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Radar Comparison */}
      <motion.div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 shadow-xl"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <h2 className="text-lg font-semibold text-white mb-1">Performance Comparison</h2>
        <p className="text-sm text-slate-400 mb-6">Visual benchmark vs. top competitors</p>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} />
              <Radar name="ContentKing" dataKey="ContentKing" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} />
              <Radar name="SocialAce" dataKey="SocialAce" stroke="#a855f7" fill="#a855f7" fillOpacity={0.15} />
              <Radar name="You" dataKey="You" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-4 mt-4 justify-center text-sm text-slate-400">
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-blue-500/60" />ContentKing</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-purple-500/60" />SocialAce</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-emerald-500/60" />You</span>
        </div>
      </motion.div>

      {/* Insights */}
      <motion.div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-6 shadow-xl"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-yellow-400" />
          <h2 className="text-lg font-semibold text-white">Key Insights</h2>
        </div>
        <ul className="space-y-3 text-sm text-slate-300">
          <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />ContentKing posts 12x/week — consider increasing your posting frequency to stay competitive.</li>
          <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />Your content quality score (80) is the highest — leverage this with more consistent publishing.</li>
          <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />Video tutorials drive 3x more engagement for ContentKing — explore short-form video content.</li>
        </ul>
      </motion.div>
    </div>
  );
}
