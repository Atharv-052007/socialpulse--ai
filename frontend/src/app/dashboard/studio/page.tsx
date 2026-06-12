"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Sparkles, 
  Copy, 
  Check, 
  History, 
  MessageSquare, 
  Hash, 
  Lightbulb, 
  Loader2,
  Trash2,
  Search,
  PlusCircle,
  AlertTriangle,
  X
} from "lucide-react";

type GenerationType = "caption" | "hashtags" | "ideas";

interface HistoryItem {
  id: string;
  type: GenerationType;
  prompt: string;
  result: string;
  timestamp: number;
}

export default function AIStudioPage() {
  const [activeTab, setActiveTab] = useState<GenerationType>("caption");
  
  // Active Input State
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");
  
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // History State
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Dialog State
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [showClearAllDialog, setShowClearAllDialog] = useState(false);

  // Load History from Local Storage
  useEffect(() => {
    const saved = localStorage.getItem("aiStudioHistory");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  // Save History to Local Storage
  useEffect(() => {
    localStorage.setItem("aiStudioHistory", JSON.stringify(history));
  }, [history]);

  // Tab Switch handler
  const handleTabSwitch = (tab: GenerationType) => {
    setActiveTab(tab);
    setInputValue("");
    setResult("");
  };

  const handleNewGeneration = () => {
    setInputValue("");
    setResult("");
  };

  const handleGenerate = () => {
    if (!inputValue.trim()) return;
    setIsLoading(true);
    setResult("");
    
    setTimeout(() => {
      let mockResult = "";
      
      if (activeTab === "caption") {
        mockResult = `🌟 Ready to take things to the next level? Exploring the amazing possibilities of ${inputValue} today! Let us know your thoughts in the comments below 👇✨ #Innovation #Growth #Trending`;
      } else if (activeTab === "hashtags") {
        const baseTags = ["#Trending", "#Viral", "#ExplorePage", "#InstaGood", "#Daily", "#Tips"];
        const nicheTags = Array(14).fill(0).map((_, i) => `#${inputValue.replace(/\s+/g, '')}${i+1}`);
        mockResult = [...baseTags, ...nicheTags].join(" ");
      } else if (activeTab === "ideas") {
        mockResult = Array(10).fill(0).map((_, i) => `${i+1}. "Behind the scenes" look at a day in the ${inputValue} field.\n${i+10}. Top 5 mistakes beginners make in ${inputValue}.\n${i+20}. How ${inputValue} is changing in 2026.`).slice(0, 30).join("\n");
      }

      setResult(mockResult);
      setIsLoading(false);
      
      // Add to history
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        type: activeTab,
        prompt: inputValue,
        result: mockResult,
        timestamp: Date.now()
      };
      setHistory(prev => [newItem, ...prev]);
    }, 1500);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeleteItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
    setItemToDelete(null);
  };

  const handleClearAllHistory = () => {
    setHistory(prev => prev.filter(item => item.type !== activeTab));
    setShowClearAllDialog(false);
  };

  // Filter history by active tab and search query
  const filteredHistory = history.filter(item => {
    if (item.type !== activeTab) return false;
    if (searchQuery) {
      return item.prompt.toLowerCase().includes(searchQuery.toLowerCase()) || 
             item.result.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="space-y-8 pb-10 relative">
      <div>
        <motion.h1 
          className="text-3xl font-bold tracking-tight text-white flex items-center gap-3"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          AI Content Studio
        </motion.h1>
        <motion.p 
          className="text-slate-400 mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Generate captions, hashtags, and content ideas in seconds using AI.
        </motion.p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Generator Area */}
        <motion.div 
          className="flex-1 space-y-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Tabs */}
          <div className="flex p-1 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 w-fit">
            <button
              onClick={() => handleTabSwitch("caption")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "caption" ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25" : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Caption Generator
            </button>
            <button
              onClick={() => handleTabSwitch("hashtags")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "hashtags" ? "bg-purple-600 text-white shadow-lg shadow-purple-500/25" : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Hash className="w-4 h-4" />
              Hashtags
            </button>
            <button
              onClick={() => handleTabSwitch("ideas")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "ideas" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/25" : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              Content Ideas
            </button>
          </div>

          {/* Generator Card */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-6 relative overflow-hidden">
            <div className="absolute top-[-50%] right-[-10%] w-[50%] h-[100%] bg-blue-500/10 blur-[100px] pointer-events-none rounded-full" />
            
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-white">
                {activeTab === 'caption' ? 'Create Caption' : activeTab === 'hashtags' ? 'Create Hashtags' : 'Create Ideas'}
              </h2>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleNewGeneration}
                className="text-slate-400 hover:text-white hover:bg-white/10"
              >
                <PlusCircle className="w-4 h-4 mr-2" />
                New Generation
              </Button>
            </div>

            <div className="space-y-4 relative z-10">
              <div className="space-y-2">
                <Label htmlFor="mainInput" className="text-slate-300">
                  {activeTab === "caption" ? "What is your post about?" : 
                   activeTab === "hashtags" ? "What is your niche or topic?" : 
                   "Enter your industry or target audience"}
                </Label>
                <Input 
                  id="mainInput" 
                  placeholder={
                    activeTab === "caption" ? "e.g. Launching a new eco-friendly coffee mug..." : 
                    activeTab === "hashtags" ? "e.g. Fitness, Digital Marketing, Travel..." : 
                    "e.g. Real Estate Agents, Software Developers..."
                  }
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className={`bg-black/40 border-white/10 text-white h-12 focus-visible:ring-${
                    activeTab === "caption" ? "blue-500" : activeTab === "hashtags" ? "purple-500" : "emerald-500"
                  }`}
                />
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 relative z-10">
              <Button 
                onClick={handleGenerate} 
                disabled={isLoading || !inputValue.trim()}
                className={`w-full sm:w-auto h-12 px-8 font-medium text-white shadow-lg transition-all ${
                  activeTab === "caption" ? "bg-blue-600 hover:bg-blue-700 shadow-blue-500/20" :
                  activeTab === "hashtags" ? "bg-purple-600 hover:bg-purple-700 shadow-purple-500/20" :
                  "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20"
                }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate {activeTab === "caption" ? "Caption" : activeTab === "hashtags" ? "Hashtags" : "Ideas"}
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Result Area */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: "auto", scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 overflow-hidden relative"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Generated Result</h3>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleCopy}
                    className="bg-white/5 border-white/10 text-white hover:bg-white/10"
                  >
                    {copied ? <Check className="w-4 h-4 mr-2 text-emerald-400" /> : <Copy className="w-4 h-4 mr-2" />}
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                </div>
                <Textarea 
                  readOnly 
                  value={result} 
                  className={`min-h-[150px] bg-black/40 border-white/10 text-slate-200 resize-none focus-visible:ring-0 ${
                    activeTab === "ideas" ? "min-h-[300px]" : ""
                  }`}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Sidebar: Prompt History */}
        <motion.div 
          className="w-full lg:w-80 flex-shrink-0"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 h-[700px] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-slate-400" />
                <h2 className="text-lg font-semibold text-white">History</h2>
              </div>
              {filteredHistory.length > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setShowClearAllDialog(true)}
                  className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 px-2 h-8"
                >
                  Clear All
                </Button>
              )}
            </div>

            <div className="relative mb-4">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <Input 
                placeholder="Search history..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-black/40 border-white/10 text-white pl-9 text-sm h-10"
              />
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              <AnimatePresence>
                {filteredHistory.map((item, i) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group relative"
                    onClick={() => {
                      setInputValue(item.prompt);
                      setResult(item.result);
                    }}
                  >
                    <button 
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1.5 bg-black/40 rounded-md text-slate-400 hover:text-rose-400 transition-all z-10"
                      onClick={(e) => { e.stopPropagation(); setItemToDelete(item.id); }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium px-2 py-1 rounded-md bg-white/10 text-slate-300 capitalize flex items-center gap-1">
                        {item.type === "caption" ? <MessageSquare className="w-3 h-3" /> : item.type === "hashtags" ? <Hash className="w-3 h-3" /> : <Lightbulb className="w-3 h-3" />}
                        {item.type === "ideas" ? "Ideas" : item.type === "hashtags" ? "Hashtags" : "Caption"}
                      </span>
                      <span className="text-[10px] text-slate-500 pr-6">{formatDate(item.timestamp)}</span>
                    </div>
                    <p className="text-sm text-white font-medium truncate mb-1">{item.prompt}</p>
                    <p className="text-xs text-slate-400 line-clamp-2">{item.result}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredHistory.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-slate-500">
                  <History className="w-12 h-12 mb-4 opacity-20" />
                  <p className="text-sm">No history found</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Confirmation Dialogs */}
      <AnimatePresence>
        {itemToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-900 border border-white/10 p-6 rounded-2xl shadow-2xl max-w-sm w-full relative"
            >
              <div className="flex items-center gap-3 mb-4 text-rose-400">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="text-lg font-semibold text-white">Delete Item</h3>
              </div>
              <p className="text-slate-400 mb-6 text-sm">Are you sure you want to delete this generated item? This action cannot be undone.</p>
              <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setItemToDelete(null)} className="text-slate-300 hover:text-white hover:bg-white/10">Cancel</Button>
                <Button variant="destructive" onClick={() => handleDeleteItem(itemToDelete)} className="bg-rose-600 hover:bg-rose-700">Delete</Button>
              </div>
            </motion.div>
          </div>
        )}

        {showClearAllDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-900 border border-white/10 p-6 rounded-2xl shadow-2xl max-w-sm w-full relative"
            >
              <div className="flex items-center gap-3 mb-4 text-rose-400">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="text-lg font-semibold text-white">Clear All History</h3>
              </div>
              <p className="text-slate-400 mb-6 text-sm">Are you sure you want to delete ALL {activeTab} history? This action cannot be undone.</p>
              <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setShowClearAllDialog(false)} className="text-slate-300 hover:text-white hover:bg-white/10">Cancel</Button>
                <Button variant="destructive" onClick={handleClearAllHistory} className="bg-rose-600 hover:bg-rose-700">Clear All</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
