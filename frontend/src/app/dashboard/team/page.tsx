"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCheck, Users, Plus, MoreHorizontal, Mail, X } from "lucide-react";

type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Invited";
};

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([
    { id: "1", name: "testuser", email: "test@example.com", role: "Admin", status: "Active" },
    { id: "2", name: "Sarah Connor", email: "sarah@example.com", role: "Editor", status: "Active" },
    { id: "3", name: "John Smith", email: "john@example.com", role: "Viewer", status: "Invited" },
  ]);

  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteForm, setInviteForm] = useState({ email: "", role: "Editor" });

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteForm.email) return;

    const newMember: TeamMember = {
      id: Math.random().toString(36).substr(2, 9),
      name: "Pending Invite",
      email: inviteForm.email,
      role: inviteForm.role as "Admin" | "Editor" | "Viewer",
      status: "Invited"
    };

    setMembers([...members, newMember]);
    setInviteForm({ email: "", role: "Editor" });
    setInviteModalOpen(false);
  };

  const removeMember = (id: string) => {
    setMembers(members.filter(m => m.id !== id));
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Team Management</h1>
          <p className="text-slate-400 mt-1">Manage team members, roles, and permissions.</p>
        </div>
        <Button 
          onClick={() => setInviteModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Invite Member
        </Button>
      </div>

      <Card className="bg-[#0f1219] border-white/5 rounded-xl shadow-lg mt-6">
        <CardHeader className="border-b border-white/5 pb-4">
          <CardTitle className="text-lg font-semibold text-white">All Members</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.02]">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">User</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {members.map((member) => {
                  const initials = member.name === "Pending Invite" 
                    ? "?" 
                    : member.name.split(" ").map(n => n[0]).join("").toUpperCase();
                  
                  return (
                    <tr key={member.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-inner flex-shrink-0 ${
                            member.status === 'Invited' 
                              ? 'bg-slate-800 text-slate-400 border border-slate-700 dashed' 
                              : 'bg-gradient-to-br from-indigo-500 to-purple-500 text-white'
                          }`}>
                            {initials}
                          </div>
                          <div>
                            <p className={`text-sm font-medium ${member.status === 'Invited' ? 'text-slate-400 italic' : 'text-white'}`}>
                              {member.name}
                            </p>
                            <p className="text-xs text-slate-500">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-slate-300">{member.role}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          member.status === 'Active' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <button 
                          onClick={() => removeMember(member.id)}
                          className="text-xs text-rose-400 hover:text-rose-300 transition-colors px-2 py-1 rounded hover:bg-rose-500/10"
                        >
                          {member.status === 'Invited' ? 'Revoke' : 'Remove'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Invite Modal Overlay */}
      {inviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl relative overflow-hidden"
          >
            <button 
              onClick={() => setInviteModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-white mb-1">Invite Team Member</h2>
            <p className="text-sm text-slate-400 mb-6">Send an email invitation to join your workspace.</p>
            
            <form onSubmit={handleInvite} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-slate-300">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                  <Input 
                    required
                    type="email"
                    placeholder="colleague@example.com"
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                    className="bg-black/40 border-white/10 text-white focus-visible:ring-indigo-500 pl-9" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">Role</Label>
                <select 
                  className="w-full bg-black/40 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-indigo-500"
                  value={inviteForm.role}
                  onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })}
                >
                  <option value="Admin">Admin (Full Access)</option>
                  <option value="Editor">Editor (Can post and edit)</option>
                  <option value="Viewer">Viewer (Read-only analytics)</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setInviteModalOpen(false)}
                  className="bg-transparent border-white/10 text-white hover:bg-white/5"
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  Send Invitation
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
