"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Palette, Shield, Link2,
  Moon, Sun, Monitor, Trash2, AlertTriangle, X
} from "lucide-react";

type Tab = "appearance" | "security" | "integrations";

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Shield },
  { id: "integrations", label: "Integrations", icon: Link2 },
];

const ToggleSwitch = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
  <button onClick={onToggle} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? "bg-blue-600" : "bg-slate-700"}`}>
    <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}`} />
  </button>
);

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("appearance");
  const [theme, setThemeState] = useState<"dark" | "light" | "system">(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("sp-theme") as "dark" | "light" | "system") || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", prefersDark);
    } else {
      root.classList.toggle("dark", theme === "dark");
    }
    localStorage.setItem("sp-theme", theme);
  }, [theme]);

  const setTheme = (t: "dark" | "light" | "system") => {
    setThemeState(t);
  };

  const [integrations, setIntegrations] = useState([
    { name: "Twitter / X", handle: "@johndoe", status: "connected", bg: "bg-slate-500/10", text: "text-slate-400" },
    { name: "Instagram", handle: "@johndoe_ig", status: "connected", bg: "bg-pink-500/10", text: "text-pink-400" },
    { name: "LinkedIn", handle: "John Doe", status: "disconnected", bg: "bg-blue-400/10", text: "text-blue-400" },
    { name: "Facebook", handle: "/johndoe", status: "disconnected", bg: "bg-blue-600/10", text: "text-blue-500" },
    { name: "YouTube", handle: "/c/johndoe", status: "disconnected", bg: "bg-red-500/10", text: "text-red-400" },
    { name: "TikTok", handle: "@johndoe", status: "disconnected", bg: "bg-slate-700/30", text: "text-white" },
  ]);

  const [connectModal, setConnectModal] = useState<{ open: boolean; platform: string | null }>({ open: false, platform: null });
  const [connectForm, setConnectForm] = useState({ handle: "", profileLink: "", accountType: "business" });

  const disconnectIntegration = (name: string) => {
    setIntegrations(integrations.map(intg => 
      intg.name === name ? { ...intg, status: "disconnected" } : intg
    ));
  };

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (connectModal.platform) {
      setIntegrations(integrations.map(intg => 
        intg.name === connectModal.platform 
          ? { ...intg, status: "connected", handle: connectForm.handle || intg.handle } 
          : intg
      ));
    }
    setConnectModal({ open: false, platform: null });
    setConnectForm({ handle: "", profileLink: "", accountType: "business" });
  };

  return (
    <div className="space-y-8 pb-10 max-w-5xl">
      <div>
        <motion.h1 className="text-3xl font-bold tracking-tight text-white" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          Settings
        </motion.h1>
        <motion.p className="text-slate-400 mt-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          Manage your account, preferences, and integrations.
        </motion.p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <motion.nav className="lg:w-52 flex-shrink-0 flex lg:flex-col flex-row gap-1 overflow-x-auto"
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-left whitespace-nowrap ${
                  activeTab === tab.id ? "bg-blue-600/20 text-blue-400 border border-blue-500/30" : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}>
                <Icon className="w-4 h-4 flex-shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </motion.nav>

        {/* Settings Panel */}
        <motion.div className="flex-1 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />

          {/* Appearance Tab */}
          {activeTab === "appearance" && (
            <div className="space-y-6 relative z-10">
              <h2 className="text-lg font-semibold text-white">Appearance</h2>
              <div className="space-y-3">
                <Label className="text-slate-300">Theme</Label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "dark", label: "Dark", icon: Moon },
                    { id: "light", label: "Light", icon: Sun },
                    { id: "system", label: "System", icon: Monitor },
                  ].map(t => {
                    const Icon = t.icon;
                    return (
                      <button key={t.id} onClick={() => setTheme(t.id as typeof theme)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                          theme === t.id ? "border-blue-500 bg-blue-500/10 text-blue-400" : "border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                        }`}>
                        <Icon className="w-5 h-5" />
                        <span className="text-sm font-medium">{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="space-y-6 relative z-10">
              <h2 className="text-lg font-semibold text-white">Security</h2>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-4">
                  <h3 className="text-white font-medium">Change Password</h3>
                  <div className="space-y-3">
                    <Input type="password" placeholder="Current password" className="bg-black/40 border-white/10 text-white focus-visible:ring-blue-500" />
                    <Input type="password" placeholder="New password" className="bg-black/40 border-white/10 text-white focus-visible:ring-blue-500" />
                    <Input type="password" placeholder="Confirm new password" className="bg-black/40 border-white/10 text-white focus-visible:ring-blue-500" />
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">Update Password</Button>
                </div>
                <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">Delete Account</p>
                    <p className="text-slate-400 text-xs mt-0.5 mb-3">Permanently delete your account and all associated data. This action cannot be undone.</p>
                    <Button variant="destructive" size="sm" className="bg-rose-600 hover:bg-rose-700">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Integrations Tab */}
          {activeTab === "integrations" && (
            <div className="space-y-6 relative z-10">
              <h2 className="text-lg font-semibold text-white">Platform Integrations</h2>
              <div className="space-y-3">
                {integrations.map((intg) => (
                  <div key={intg.name} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${intg.bg} ${intg.text} font-bold text-sm`}>
                        {intg.name[0]}
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{intg.name}</p>
                        <p className="text-slate-400 text-xs">{intg.handle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${intg.status === "connected" ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-500/10 text-slate-400"}`}>
                        {intg.status}
                      </span>
                      <Button 
                        onClick={() => {
                          if (intg.status === "connected") {
                            disconnectIntegration(intg.name);
                          } else {
                            setConnectModal({ open: true, platform: intg.name });
                          }
                        }} 
                        size="sm" 
                        variant="outline" 
                        className={`h-8 text-xs ${intg.status === "connected" ? "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10" : "bg-blue-600/10 border-blue-500/30 text-blue-400 hover:bg-blue-600/20"}`}>
                        {intg.status === "connected" ? "Disconnect" : "Connect"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </motion.div>
      </div>

      {/* Connection Modal Overlay */}
      {connectModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl relative overflow-hidden"
          >
            <button 
              onClick={() => setConnectModal({ open: false, platform: null })}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-white mb-1">Connect {connectModal.platform}</h2>
            <p className="text-sm text-slate-400 mb-6">Enter your details to authorize the connection.</p>
            
            <form onSubmit={handleConnectSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-slate-300">Profile Handle / Username</Label>
                <Input 
                  required
                  placeholder="@yourusername"
                  value={connectForm.handle}
                  onChange={(e) => setConnectForm({ ...connectForm, handle: e.target.value })}
                  className="bg-black/40 border-white/10 text-white focus-visible:ring-blue-500" 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">Profile Link (URL)</Label>
                <Input 
                  required
                  type="url"
                  placeholder="https://"
                  value={connectForm.profileLink}
                  onChange={(e) => setConnectForm({ ...connectForm, profileLink: e.target.value })}
                  className="bg-black/40 border-white/10 text-white focus-visible:ring-blue-500" 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">Account Type</Label>
                <select 
                  className="w-full bg-black/40 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-blue-500"
                  value={connectForm.accountType}
                  onChange={(e) => setConnectForm({ ...connectForm, accountType: e.target.value })}
                >
                  <option value="business">Business / Company Page</option>
                  <option value="creator">Creator Account</option>
                  <option value="personal">Personal Profile</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setConnectModal({ open: false, platform: null })}
                  className="bg-transparent border-white/10 text-white hover:bg-white/5"
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Authorize App
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
