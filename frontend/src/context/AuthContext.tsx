"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  companyName?: string;
  role?: string;
  token: string;
}

interface StoredUser extends AuthUser {
  password: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, companyName?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function getUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("sp_users") || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem("sp_users", JSON.stringify(users));
}

function genId(): string {
  return Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
}

function genToken(): string {
  return genId() + genId();
}

function encodePass(pw: string): string {
  return btoa(pw);
}

function decodePass(encoded: string): string {
  return atob(encoded);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("sp_user");
    const token = localStorage.getItem("sp_token");
    if (stored && token) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("sp_user");
        localStorage.removeItem("sp_token");
      }
    }
    setIsLoading(false);
  }, []);

  const saveUser = (userData: AuthUser) => {
    localStorage.setItem("sp_user", JSON.stringify(userData));
    localStorage.setItem("sp_token", userData.token);
    setUser(userData);
  };

  const login = useCallback(async (email: string, password: string) => {
    const users = getUsers();
    const found = users.find((u) => u.email === email.toLowerCase().trim());
    if (!found || decodePass(found.password) !== password) {
      throw new Error("Invalid email or password.");
    }
    const { password: _, ...safe } = found;
    saveUser(safe);
    router.push("/dashboard");
  }, [router]);

  const register = useCallback(async (name: string, email: string, password: string, companyName?: string) => {
    const users = getUsers();
    const emailLower = email.toLowerCase().trim();
    if (users.some((u) => u.email === emailLower)) {
      throw new Error("An account with this email already exists.");
    }
    const isFirst = users.length === 0;
    const newUser: StoredUser = {
      _id: genId(),
      name: name.trim(),
      email: emailLower,
      password: encodePass(password),
      companyName: companyName?.trim(),
      role: isFirst ? "admin" : "user",
      token: genToken(),
    };
    users.push(newUser);
    saveUsers(users);
    const { password: _, ...safe } = newUser;
    saveUser(safe);
    router.push("/dashboard");
  }, [router]);

  const logout = useCallback(() => {
    localStorage.removeItem("sp_user");
    localStorage.removeItem("sp_token");
    setUser(null);
    router.push("/login");
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
