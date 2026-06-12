"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Blocks, Link2, Plus } from "lucide-react";

export default function IntegrationsPage() {
  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Integrations</h1>
        <p className="text-slate-400 mt-1">Connect your favorite tools and social platforms to SocialPulse AI.</p>
      </div>

      <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg border-dashed border-2 p-10 mt-6">
        <CardContent className="flex flex-col items-center justify-center text-center py-12">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4">
            <Blocks className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Explore App Directory</h2>
          <p className="text-slate-400 max-w-sm mb-6">
            We're building out our integration marketplace. Soon you'll be able to connect with Slack, Google Drive, Canva, and more.
          </p>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-medium rounded-lg transition-colors">
            <Link2 className="w-4 h-4" />
            Request an Integration
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
