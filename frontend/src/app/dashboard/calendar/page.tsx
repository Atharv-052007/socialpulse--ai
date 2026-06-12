"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  ChevronLeft, ChevronRight, Plus, Camera, Globe, Hash, Briefcase, Play, 
  Calendar as CalendarIcon, Clock, Edit2, Trash2, X, MoreVertical, LayoutGrid, List
} from "lucide-react";

type Platform = "Instagram" | "Facebook" | "X" | "LinkedIn" | "YouTube";
type Status = "Draft" | "Scheduled" | "Published";

interface Post {
  id: string;
  title: string;
  platform: Platform;
  status: Status;
  date: string; // YYYY-MM-DD
  time: string;
}

const PLATFORM_ICONS: Record<Platform, React.ElementType> = {
  Instagram: Camera,
  Facebook: Globe,
  X: Hash,
  LinkedIn: Briefcase,
  YouTube: Play,
};

const PLATFORM_COLORS: Record<Platform, string> = {
  Instagram: "text-pink-400 bg-pink-500/10 border-pink-500/20",
  Facebook: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  X: "text-slate-300 bg-slate-500/10 border-slate-500/20",
  LinkedIn: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  YouTube: "text-red-500 bg-red-500/10 border-red-500/20",
};

const STATUS_COLORS: Record<Status, string> = {
  Draft: "bg-slate-500/20 text-slate-300 border-slate-500/30",
  Scheduled: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  Published: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
};

// Generate current month days (Simulated for June 2026)
const DAYS_IN_MONTH = 30;
const START_DAY_OFFSET = 1; // 1st is a Monday
const calendarDays = Array.from({ length: 35 }, (_, i) => {
  const dayNum = i - START_DAY_OFFSET + 1;
  return dayNum > 0 && dayNum <= DAYS_IN_MONTH ? dayNum : null;
});

const INITIAL_POSTS: Post[] = [
  { id: "1", title: "Product Launch Announce", platform: "LinkedIn", status: "Published", date: "2026-06-02", time: "09:00 AM" },
  { id: "2", title: "Behind the scenes vlog", platform: "YouTube", status: "Published", date: "2026-06-05", time: "05:00 PM" },
  { id: "3", title: "10 AI Tools to scale design", platform: "Instagram", status: "Published", date: "2026-06-08", time: "10:00 AM" },
  { id: "4", title: "New AI features announcement", platform: "Instagram", status: "Scheduled", date: "2026-06-12", time: "11:00 AM" },
  { id: "5", title: "LinkedIn growth strategies", platform: "LinkedIn", status: "Scheduled", date: "2026-06-13", time: "09:30 AM" },
  { id: "6", title: "Quick tips thread", platform: "X", status: "Scheduled", date: "2026-06-14", time: "03:00 PM" },
  { id: "7", title: "Weekly AI news roundup", platform: "YouTube", status: "Draft", date: "2026-06-15", time: "04:30 PM" },
  { id: "8", title: "Feature highlight: Analytics", platform: "Facebook", status: "Draft", date: "2026-06-18", time: "12:00 PM" },
  { id: "9", title: "Customer Success Story", platform: "LinkedIn", status: "Draft", date: "2026-06-22", time: "10:00 AM" },
];

export default function CalendarPage() {
  const [view, setView] = useState<"Month" | "Week" | "Day">("Month");
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  
  // Modals state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"Create" | "Edit">("Create");
  const [currentPost, setCurrentPost] = useState<Partial<Post>>({ platform: "Instagram", status: "Draft" });
  
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState<string | null>(null);

  // Drag and drop state
  const [draggedPostId, setDraggedPostId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedPostId(id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = (e: React.DragEvent, targetDate: string) => {
    e.preventDefault();
    if (draggedPostId) {
      setPosts(posts.map(p => p.id === draggedPostId ? { ...p, date: targetDate } : p));
      setDraggedPostId(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const openCreateModal = (dateStr?: string) => {
    setModalMode("Create");
    setCurrentPost({ 
      title: "", 
      platform: "Instagram", 
      status: "Draft", 
      date: dateStr || "2026-06-12", 
      time: "12:00 PM" 
    });
    setModalOpen(true);
  };

  const openEditModal = (post: Post, e: React.MouseEvent) => {
    e.stopPropagation();
    setModalMode("Edit");
    setCurrentPost(post);
    setModalOpen(true);
  };

  const savePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === "Create") {
      setPosts([...posts, { ...currentPost, id: Math.random().toString() } as Post]);
    } else {
      setPosts(posts.map(p => p.id === currentPost.id ? currentPost as Post : p));
    }
    setModalOpen(false);
  };

  const deletePost = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
    setDeleteConfirmOpen(null);
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] -mx-4 sm:-mx-6 lg:-mx-8">
      
      {/* Left Main Content */}
      <div className="flex-1 flex flex-col bg-[#0f1219]/50 backdrop-blur-xl border-r border-white/10 overflow-hidden">
        
        {/* Calendar Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-white">June 2026</h1>
            <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-white/10">
              <button className="p-1 text-slate-400 hover:text-white hover:bg-white/10 rounded"><ChevronLeft className="w-5 h-5" /></button>
              <span className="text-xs font-medium text-slate-300 px-2">Today</span>
              <button className="p-1 text-slate-400 hover:text-white hover:bg-white/10 rounded"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
              {["Month", "Week", "Day"].map((v) => (
                <button 
                  key={v}
                  onClick={() => setView(v as any)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${view === v ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                >
                  {v}
                </button>
              ))}
            </div>
            <Button onClick={() => openCreateModal()} className="bg-indigo-600 hover:bg-indigo-700 text-white h-9 px-4">
              <Plus className="w-4 h-4 mr-2" /> Create Post
            </Button>
          </div>
        </div>

        {/* Calendar Grid (Month View) */}
        <div className="flex-1 flex flex-col overflow-auto custom-scrollbar bg-[#0b0d13]">
          {view === "Month" && (
            <div className="min-w-[800px] h-full flex flex-col">
              {/* Days Header */}
              <div className="grid grid-cols-7 border-b border-white/10 bg-[#0f1219] shrink-0">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => (
                  <div key={day} className="py-3 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider border-r border-white/5 last:border-0">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Grid Cells */}
              <div className="flex-1 grid grid-cols-7 grid-rows-5">
                {calendarDays.map((day, idx) => {
                  const dateStr = day ? `2026-06-${day.toString().padStart(2, '0')}` : null;
                  const dayPosts = dateStr ? posts.filter(p => p.date === dateStr) : [];
                  const isToday = day === 12;

                  return (
                    <div 
                      key={idx} 
                      className={`border-r border-b border-white/5 last:border-r-0 min-h-[120px] p-2 flex flex-col transition-colors ${day ? 'hover:bg-white/[0.02]' : 'bg-white/[0.01]'} ${isToday ? 'bg-indigo-500/5' : ''}`}
                      onDragOver={day ? handleDragOver : undefined}
                      onDrop={day ? (e) => handleDrop(e, dateStr!) : undefined}
                      onClick={() => day && openCreateModal(dateStr!)}
                    >
                      {day && (
                        <div className="flex justify-between items-start mb-2">
                          <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400'}`}>
                            {day}
                          </span>
                        </div>
                      )}
                      <div className="flex-1 space-y-1.5 overflow-y-auto custom-scrollbar pr-1">
                        {dayPosts.map(post => {
                          const Icon = PLATFORM_ICONS[post.platform];
                          return (
                            <div 
                              key={post.id}
                              draggable
                              onDragStart={(e) => handleDragStart(e, post.id)}
                              onClick={(e) => openEditModal(post, e)}
                              className={`group cursor-grab active:cursor-grabbing p-1.5 rounded-md border text-xs flex flex-col gap-1 transition-all hover:brightness-110 ${PLATFORM_COLORS[post.platform]} relative`}
                            >
                              <div className="flex items-center gap-1.5">
                                <Icon className="w-3 h-3 flex-shrink-0" />
                                <span className="font-semibold truncate">{post.title}</span>
                              </div>
                              <div className="flex items-center justify-between opacity-80">
                                <span className="text-[9px]">{post.time}</span>
                                <span className={`text-[9px] px-1.5 py-0.5 rounded-sm font-medium ${STATUS_COLORS[post.status]}`}>
                                  {post.status}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          
          {view === "Week" && (
            <div className="flex-1 flex flex-col bg-[#0b0d13] overflow-auto custom-scrollbar min-w-[800px]">
              <div className="grid grid-cols-7 border-b border-white/10 bg-[#0f1219] shrink-0">
                {["Mon 9", "Tue 10", "Wed 11", "Thu 12", "Fri 13", "Sat 14", "Sun 15"].map((day, i) => {
                  const dayNum = parseInt(day.split(" ")[1]);
                  const isToday = dayNum === 12;
                  return (
                    <div key={day} className={`py-3 px-3 text-center border-r border-white/5 last:border-0 ${isToday ? 'bg-indigo-500/5' : ''}`}>
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{day}</div>
                      {isToday && <span className="text-[10px] text-indigo-400 font-medium">Today</span>}
                    </div>
                  );
                })}
              </div>
              <div className="flex-1 grid grid-cols-7">
                {Array.from({ length: 7 }).map((_, colIdx) => {
                  const dayNum = 9 + colIdx;
                  const dateStr = `2026-06-${dayNum.toString().padStart(2, '0')}`;
                  const dayPosts = posts.filter(p => p.date === dateStr);
                  const isToday = dayNum === 12;
                  return (
                    <div key={colIdx} className={`border-r border-white/5 last:border-r-0 p-2 space-y-2 ${isToday ? 'bg-indigo-500/5' : 'bg-white/[0.01]'}`}>
                      {dayPosts.map(post => {
                        const Icon = PLATFORM_ICONS[post.platform];
                        return (
                          <div
                            key={post.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, post.id)}
                            onClick={(e) => openEditModal(post, e)}
                            className={`p-2.5 rounded-xl border text-xs cursor-grab active:cursor-grabbing transition-all hover:brightness-110 ${PLATFORM_COLORS[post.platform]}`}
                          >
                            <div className="flex items-center gap-1.5 mb-1.5">
                              <Icon className="w-3 h-3 flex-shrink-0" />
                              <span className="font-semibold truncate">{post.title}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] opacity-80">{post.time}</span>
                              <span className={`text-[9px] px-1.5 py-0.5 rounded-sm font-medium ${STATUS_COLORS[post.status]}`}>
                                {post.status}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                      <button
                        onClick={() => openCreateModal(dateStr)}
                        className="w-full py-1.5 text-[10px] text-slate-500 hover:text-slate-300 hover:bg-white/5 rounded-lg border border-dashed border-white/5 transition-colors"
                      >
                        + Add Post
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {view === "Day" && (
            <div className="flex-1 flex flex-col bg-[#0b0d13] overflow-auto custom-scrollbar">
              <div className="bg-[#0f1219] border-b border-white/10 px-6 py-4 shrink-0">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-bold text-white">Thursday, June 12, 2026</h2>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">Today</span>
                </div>
              </div>
              <div className="flex-1 space-y-3 p-6 max-w-3xl">
                {posts.filter(p => p.date === "2026-06-12").length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <CalendarIcon className="w-12 h-12 text-slate-600 mb-3" />
                    <h3 className="text-lg font-medium text-white mb-1">No posts scheduled today</h3>
                    <p className="text-sm text-slate-400 mb-4">Plan your content for a productive day.</p>
                    <Button onClick={() => openCreateModal("2026-06-12")} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                      <Plus className="w-4 h-4 mr-2" /> Create Post
                    </Button>
                  </div>
                ) : (
                  posts.filter(p => p.date === "2026-06-12").map((post, i) => {
                    const Icon = PLATFORM_ICONS[post.platform];
                    return (
                      <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        onClick={(e) => openEditModal(post, e)}
                        className={`p-5 rounded-2xl border cursor-pointer transition-all hover:brightness-110 ${PLATFORM_COLORS[post.platform]}`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${post.platform === 'Instagram' ? 'bg-pink-500/10' : post.platform === 'Facebook' ? 'bg-blue-500/10' : post.platform === 'X' ? 'bg-slate-500/10' : post.platform === 'LinkedIn' ? 'bg-blue-400/10' : 'bg-red-500/10'}`}>
                              <Icon className={`w-6 h-6 ${post.platform === 'Instagram' ? 'text-pink-400' : post.platform === 'Facebook' ? 'text-blue-500' : post.platform === 'X' ? 'text-slate-300' : post.platform === 'LinkedIn' ? 'text-blue-400' : 'text-red-500'}`} />
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-white">{post.title}</h3>
                              <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.time}</span>
                                <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[post.status]}`}>
                                  {post.status}
                                </span>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); setDeleteConfirmOpen(post.id); }}
                            className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-white/5 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Side Panel: Upcoming Posts */}
      <div className="w-80 flex-shrink-0 bg-[#0f1219] flex flex-col overflow-hidden hidden lg:flex">
        <div className="p-5 border-b border-white/10">
          <h2 className="text-lg font-bold text-white">Upcoming</h2>
          <p className="text-xs text-slate-400 mt-1">Posts scheduled for the next 7 days</p>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar">
          {posts.filter(p => p.status === "Scheduled" || p.status === "Draft").sort((a,b) => a.date.localeCompare(b.date)).slice(0, 6).map(post => {
            const Icon = PLATFORM_ICONS[post.platform];
            return (
              <div key={post.id} onClick={(e) => openEditModal(post, e)} className="p-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 cursor-pointer transition-colors relative group">
                <div className="flex items-start gap-3 mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${PLATFORM_COLORS[post.platform]}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0 pr-2">
                    <h4 className="text-xs font-semibold text-white truncate">{post.title}</h4>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-1">
                      <CalendarIcon className="w-3 h-3" /> {post.date}
                      <Clock className="w-3 h-3 ml-1" /> {post.time}
                    </div>
                  </div>
                </div>
                <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[post.status]}`}>
                  {post.status}
                </span>
                <button 
                  onClick={(e) => { e.stopPropagation(); setDeleteConfirmOpen(post.id); }}
                  className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Create / Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-lg shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-bold text-white mb-6">{modalMode} Post</h2>
              
              <form onSubmit={savePost} className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Post Title / Caption Preview</Label>
                  <Input 
                    required autoFocus
                    placeholder="e.g. Exciting news about..."
                    value={currentPost.title}
                    onChange={(e) => setCurrentPost({ ...currentPost, title: e.target.value })}
                    className="bg-black/40 border-white/10 text-white" 
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-slate-300">Platform</Label>
                    <select 
                      className="w-full bg-black/40 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 outline-none"
                      value={currentPost.platform}
                      onChange={(e) => setCurrentPost({ ...currentPost, platform: e.target.value as Platform })}
                    >
                      <option value="Instagram">Instagram</option>
                      <option value="Facebook">Facebook</option>
                      <option value="X">X (Twitter)</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="YouTube">YouTube</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-300">Status</Label>
                    <select 
                      className="w-full bg-black/40 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 outline-none"
                      value={currentPost.status}
                      onChange={(e) => setCurrentPost({ ...currentPost, status: e.target.value as Status })}
                    >
                      <option value="Draft">Draft</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Published">Published</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-slate-300">Date (YYYY-MM-DD)</Label>
                    <Input 
                      required type="date"
                      value={currentPost.date}
                      onChange={(e) => setCurrentPost({ ...currentPost, date: e.target.value })}
                      className="bg-black/40 border-white/10 text-white [color-scheme:dark]" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-300">Time</Label>
                    <Input 
                      required type="text" placeholder="e.g. 09:00 AM"
                      value={currentPost.time}
                      onChange={(e) => setCurrentPost({ ...currentPost, time: e.target.value })}
                      className="bg-black/40 border-white/10 text-white" 
                    />
                  </div>
                </div>

                <div className="pt-6 flex justify-between items-center">
                  {modalMode === "Edit" ? (
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setDeleteConfirmOpen(currentPost.id!)}
                      className="border-rose-500/20 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
                    >
                      <Trash2 className="w-4 h-4 mr-2" /> Delete
                    </Button>
                  ) : (
                    <div></div>
                  )}
                  <div className="flex gap-3">
                    <Button type="button" variant="outline" onClick={() => setModalOpen(false)} className="bg-transparent border-white/10 text-white hover:bg-white/5">
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                      {modalMode === "Edit" ? "Save Changes" : "Create Post"}
                    </Button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirmOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-rose-500/20 rounded-2xl p-6 w-full max-w-sm shadow-2xl relative text-center"
            >
              <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-rose-500" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Delete Post?</h2>
              <p className="text-sm text-slate-400 mb-6">Are you sure you want to delete this post? This action cannot be undone.</p>
              <div className="flex gap-3 justify-center">
                <Button variant="outline" onClick={() => setDeleteConfirmOpen(null)} className="bg-transparent border-white/10 text-white hover:bg-white/5 flex-1">
                  Cancel
                </Button>
                <Button onClick={() => deletePost(deleteConfirmOpen)} className="bg-rose-600 hover:bg-rose-700 text-white flex-1">
                  Delete
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
      `}} />
    </div>
  );
}
