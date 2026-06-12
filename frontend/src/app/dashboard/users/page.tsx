"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Users,
  AlertCircle,
  Loader2,
  Shield,
  UserX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";

interface UserData {
  _id: string;
  name: string;
  email: string;
  companyName?: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

interface FetchResponse {
  users: UserData[];
  total: number;
  page: number;
  pages: number;
}

export default function UsersManagementPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [users, setUsers] = useState<UserData[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserData | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (user && user.role !== "admin") {
      router.replace("/dashboard");
    }
  }, [user, router]);

  const fetchUsers = useCallback(async (_p: number, _s: string) => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (user?.role === "admin") {
      fetchUsers(page, search);
    }
  }, [user, page, search, fetchUsers]);

  const handleDeleteClick = (_u: UserData) => {};

  const confirmDelete = async () => {};

  if (user?.role !== "admin") return null;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Shield className="w-8 h-8 text-blue-500" />
            Users Management
          </h1>
          <p className="text-slate-400 mt-1">Manage platform users and their access.</p>
        </div>
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-md">
          <Users className="w-5 h-5 text-purple-400" />
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total Users</span>
            <span className="text-lg font-bold text-white leading-none">{total}</span>
          </div>
        </div>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-xl backdrop-blur-md"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => fetchUsers(page, search)} className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/20">
            Retry
          </Button>
        </motion.div>
      )}

      <div className="bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1); // Reset to first page on new search
              }}
              placeholder="Search users by name or email..."
              className="pl-9 bg-black/20 border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/50"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-black/20 text-slate-400 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Company</th>
                <th className="px-6 py-4 font-medium">Registered</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="h-10 w-48 bg-white/5 rounded animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-5 w-40 bg-white/5 rounded animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-5 w-24 bg-white/5 rounded animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-5 w-24 bg-white/5 rounded animate-pulse" /></td>
                    <td className="px-6 py-4 text-right"><div className="h-8 w-8 bg-white/5 rounded ml-auto animate-pulse" /></td>
                  </tr>
                ))
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-500">
                      <UserX className="w-12 h-12 mb-3 text-slate-600" />
                      <p className="text-base font-medium text-slate-400">No users found</p>
                      <p className="text-sm">Try adjusting your search query.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                <AnimatePresence>
                  {users.map((u, i) => (
                    <motion.tr
                      key={u._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="hover:bg-white/5 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-inner ${
                            u.role === 'admin' 
                              ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-blue-500/20' 
                              : 'bg-gradient-to-br from-slate-700 to-slate-800 text-slate-300 shadow-black/50'
                          }`}>
                            {u.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-white flex items-center gap-2">
                              {u.name}
                              {u.role === "admin" && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-wider">
                                  Admin
                                </span>
                              )}
                            </span>
                            <span className="text-xs text-slate-500">{u._id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-300">{u.email}</td>
                      <td className="px-6 py-4 text-slate-400">{u.companyName || "—"}</td>
                      <td className="px-6 py-4 text-slate-400">
                        {new Date(u.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteClick(u)}
                          disabled={u._id === user?._id}
                          className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all focus:opacity-100 disabled:opacity-0"
                          title={u._id === user?._id ? "Cannot delete yourself" : "Delete user"}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!isLoading && users.length > 0 && pages > 1 && (
          <div className="p-4 border-t border-white/10 flex items-center justify-between bg-black/20">
            <span className="text-sm text-slate-400">
              Page {page} of {pages}
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="border-white/10 bg-white/5 hover:bg-white/10 text-white"
              >
                <ChevronLeft className="w-4 h-4 mr-1" /> Prev
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.min(pages, p + 1))}
                disabled={page === pages}
                className="border-white/10 bg-white/5 hover:bg-white/10 text-white"
              >
                Next <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirmOpen && userToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => !isDeleting && setDeleteConfirmOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6">
                <div className="w-12 h-12 rounded-full bg-rose-500/20 flex items-center justify-center mb-4 border border-rose-500/30">
                  <AlertCircle className="w-6 h-6 text-rose-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Delete User</h3>
                <p className="text-slate-400 text-sm">
                  Are you sure you want to delete <span className="text-white font-medium">{userToDelete.name}</span> ({userToDelete.email})? 
                  This action cannot be undone and all of their data will be permanently removed.
                </p>
              </div>
              <div className="p-4 bg-black/20 border-t border-white/10 flex justify-end gap-3">
                <Button
                  variant="ghost"
                  onClick={() => setDeleteConfirmOpen(false)}
                  disabled={isDeleting}
                  className="text-slate-300 hover:text-white hover:bg-white/5"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-900/50"
                >
                  {isDeleting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Deleting...</> : "Delete User"}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
