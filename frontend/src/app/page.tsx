"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Sparkles, Zap, Brain, Calendar, BarChart3, Users, FileText,
  ChevronRight, Play, Star, Quote, Check, Menu, X, ArrowUpRight,
  MessageSquare, Hash, Image, Camera, Globe, Briefcase,
  ExternalLink, Globe as GlobeIcon, Video, ArrowDown,
  TrendingUp, Heart, Clock, Layers, Shield, Bot,
  ChevronDown, ChevronUp, Rocket, Plus, LucideIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ─── Types ──────────────────────────────────────────────────────────────────
interface StatItem { label: string; value: number; suffix: string; }
interface FeatureItem { icon: LucideIcon; title: string; desc: string; gradient: string; }
interface StepItem { step: string; title: string; desc: string; icon: LucideIcon; }
interface TestimonialItem { name: string; role: string; company: string; avatar: string; content: string; rating: number; }
interface PricingItem { name: string; desc: string; price: string; period: string; features: string[]; cta: string; highlighted: boolean; }
interface FAQItem { q: string; a: string; }

// ─── Mock Data ──────────────────────────────────────────────────────────────
const STATS: StatItem[] = [
  { label: "Active Users", value: 12800, suffix: "+" },
  { label: "Posts Generated", value: 456000, suffix: "+" },
  { label: "Platforms Supported", value: 8, suffix: "" },
  { label: "Avg. Engagement Boost", value: 340, suffix: "%" },
];

const FEATURES: FeatureItem[] = [
  { icon: Sparkles, title: "AI Caption Generator", desc: "Generate engaging captions optimized for each platform with one click.", gradient: "from-purple-600 to-pink-500" },
  { icon: Hash, title: "AI Hashtag Generator", desc: "Discover trending hashtags that maximize your reach and discoverability.", gradient: "from-blue-600 to-cyan-500" },
  { icon: Calendar, title: "Content Calendar", desc: "Drag-and-drop calendar with multi-platform scheduling and auto-publishing.", gradient: "from-emerald-600 to-teal-500" },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Real-time metrics, custom reports, and actionable insights at a glance.", gradient: "from-orange-600 to-rose-500" },
  { icon: Users, title: "Competitor Analysis", desc: "Benchmark against competitors and uncover winning content strategies.", gradient: "from-indigo-600 to-purple-500" },
  { icon: FileText, title: "Reports & Insights", desc: "PDF/CSV exports, auto-generated reports, and performance summaries.", gradient: "from-violet-600 to-fuchsia-500" },
];

const STEPS: StepItem[] = [
  { step: "01", title: "Connect Platforms", desc: "Link your social accounts in seconds. We support Instagram, Facebook, X, LinkedIn, YouTube, and more.", icon: Globe },
  { step: "02", title: "Generate AI Content", desc: "Use AI Studio to create captions, hashtags, and content ideas tailored to your brand voice.", icon: Brain },
  { step: "03", title: "Schedule & Publish", desc: "Plan your content calendar with drag-and-drop scheduling across all platforms.", icon: Calendar },
  { step: "04", title: "Track & Optimize", desc: "Monitor performance with real-time analytics and actionable recommendations.", icon: TrendingUp },
];

const TESTIMONIALS: TestimonialItem[] = [
  { name: "Sarah Chen", role: "Marketing Director", company: "TechFlow", avatar: "SC", content: "SocialPulse AI transformed our social media strategy. We saw a 340% increase in engagement within the first month.", rating: 5 },
  { name: "Marcus Johnson", role: "Social Media Manager", company: "GrowthLab", avatar: "MJ", content: "The AI caption generator alone saves our team 15+ hours per week. It's like having a copywriter on staff 24/7.", rating: 5 },
  { name: "Emily Rodriguez", role: "Founder", company: "Bloom Studio", avatar: "ER", content: "We switched from Hootsuite and haven't looked back. The analytics and competitor analysis are game-changing.", rating: 5 },
  { name: "David Kim", role: "CEO", company: "Nexus Digital", avatar: "DK", content: "The ROI has been incredible. Our organic reach grew 285% and we're generating more leads than ever.", rating: 5 },
  { name: "Priya Patel", role: "Content Strategist", company: "Elevate Media", avatar: "PP", content: "The AI Studio is pure magic. Hashtag suggestions are spot-on and the content ideas keep our pipeline full.", rating: 4 },
  { name: "Alex Thompson", role: "Brand Manager", company: "Pulse Branding", avatar: "AT", content: "Best investment we've made this year. The scheduling calendar alone is worth the subscription.", rating: 5 },
];

const PRICING: PricingItem[] = [
  { name: "Free", desc: "Perfect for getting started", price: "$0", period: "forever", features: ["5 social accounts", "50 AI generations/mo", "Basic analytics", "Content calendar", "Community support"], cta: "Get Started", highlighted: false },
  { name: "Pro", desc: "For growing teams", price: "$29", period: "/month", features: ["Unlimited social accounts", "Unlimited AI generations", "Advanced analytics & reports", "Content calendar + scheduling", "Competitor analysis", "Priority support", "Custom branding"], cta: "Start Free Trial", highlighted: true },
  { name: "Business", desc: "For enterprises", price: "$99", period: "/month", features: ["Everything in Pro", "Team collaboration (up to 10)", "API access", "Custom integrations", "White-label reports", "Dedicated account manager", "SLA guarantee"], cta: "Contact Sales", highlighted: false },
];

const FAQS: FAQItem[] = [
  { q: "What platforms does SocialPulse AI support?", a: "SocialPulse AI supports Instagram, Facebook, X (Twitter), LinkedIn, YouTube, TikTok, Pinterest, and Threads. We're constantly adding new platforms based on user demand." },
  { q: "How does the AI content generation work?", a: "Our AI models are trained on millions of high-performing social media posts. Simply input your topic, select your brand voice, and the AI generates platform-optimized captions, hashtags, and content ideas tailored to your audience." },
  { q: "Can I schedule posts across multiple platforms?", a: "Yes! Our Content Calendar supports drag-and-drop scheduling across all connected platforms simultaneously. You can schedule posts weeks in advance and publish automatically at optimal times." },
  { q: "Is there a free trial for paid plans?", a: "Absolutely! All paid plans come with a 14-day free trial, no credit card required. You get full access to all features during the trial period." },
  { q: "How does the competitor analysis work?", a: "Our system continuously monitors your competitors' social media activity, analyzing their engagement rates, content strategies, posting frequency, and growth patterns to provide actionable insights." },
  { q: "Can I export reports and analytics?", a: "Yes, you can export detailed reports in PDF and CSV formats. Get automated weekly/monthly reports delivered to your inbox with key metrics and insights." },
];

const LOGOS = ["TechFlow", "GrowthLab", "Bloom Studio", "Nexus Digital", "Elevate Media", "Pulse Branding", "DataSync", "CloudPeak"];

// ─── Reusable Components ─────────────────────────────────────────────────────

function useCountUp(end: number, duration = 2) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return { count, ref };
}

function SectionWrapper({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`relative py-20 md:py-28 ${className}`}>{children}</section>;
}

function SectionTitle({ label, title, desc }: { label: string; title: string; desc: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
      className="text-center max-w-3xl mx-auto mb-16 px-4">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wider uppercase mb-4">
        <Sparkles className="w-3.5 h-3.5" />{label}
      </span>
      <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">{title}</h2>
      <p className="text-lg text-slate-400 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function FloatingOrb({ className, color }: { className?: string; color: string }) {
  return (
    <motion.div
      animate={{ y: [0, -30, 0], x: [0, 15, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute w-64 h-64 rounded-full blur-[120px] pointer-events-none opacity-50 ${color} ${className}`}
    />
  );
}

function GlowButton({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) {
  return (
    <Link href={href}>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} className="relative group">
        {primary && (
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
        )}
        <Button className={`relative h-12 px-8 text-base font-semibold rounded-xl transition-all ${
          primary ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-xl shadow-purple-500/25" : "bg-white/5 border border-white/20 text-white hover:bg-white/10 backdrop-blur-md"
        }`}>
          {children}
        </Button>
      </motion.div>
    </Link>
  );
}

// ─── Section 1: Hero ────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      <FloatingOrb color="bg-purple-600" className="top-[-10%] left-[-5%]" />
      <FloatingOrb color="bg-blue-600" className="bottom-[-10%] right-[-5%]" />
      <FloatingOrb color="bg-pink-600" className="top-[40%] right-[20%]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-slate-300">Now in Public Beta</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
          Grow Your Social Media{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-purple-300">
            With AI
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          The all-in-one AI-powered platform to create, schedule, analyze, and optimize your social media content. <span className="text-white font-medium">10x your productivity.</span>
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-16">
          <GlowButton href="/register" primary>Start Free Trial <Rocket className="w-4 h-4 ml-2" /></GlowButton>
          <GlowButton href="#demo"><Play className="w-4 h-4 mr-2" /> Watch Demo</GlowButton>
        </motion.div>

        {/* Stats Counter */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-20">
          {STATS.map((stat) => {
            const { count, ref } = useCountUp(stat.value);
            return (
              <div key={stat.label} className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  <span ref={ref}>{count.toLocaleString()}</span>{stat.suffix}
                </div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5 }}
          className="relative mx-auto max-w-6xl">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
          <div className="relative rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-xl shadow-2xl shadow-purple-500/5 overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10 bg-slate-900/50">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <div className="ml-4 flex gap-1.5">
                {["Dashboard", "Analytics", "AI Studio", "Calendar"].map(t => (
                  <span key={t} className="px-3 py-1 text-xs rounded-md bg-white/10 text-slate-300 font-medium">{t}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 p-5">
              {[70, 50, 60].map((w, i) => (
                <div key={i} className="space-y-3">
                  <div className="h-3 bg-white/10 rounded-full" style={{ width: `${w}%` }} />
                  <div className="h-24 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/5" />
                  <div className="space-y-2">
                    {[40, 80, 60, 30].map((h, j) => (
                      <div key={j} className="h-2 bg-white/5 rounded-full" style={{ width: `${h}%` }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <ArrowDown className="w-6 h-6 text-slate-500" />
      </motion.div>
    </section>
  );
}

// ─── Section 2: Trusted By ──────────────────────────────────────────────────

function TrustedBySection() {
  return (
    <SectionWrapper className="py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm text-slate-500 font-medium uppercase tracking-widest mb-8">Trusted by thousands of teams worldwide</p>
        <div className="relative overflow-hidden">
          <div className="flex gap-16 animate-marquee">
            {[...LOGOS, ...LOGOS].map((name, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-600 font-bold text-xl tracking-tight flex-shrink-0">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/5 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
          width: fit-content;
        }
      `}</style>
    </SectionWrapper>
  );
}

// ─── Section 3: Features ────────────────────────────────────────────────────

function FeaturesSection() {
  return (
    <SectionWrapper id="features">
      <FloatingOrb color="bg-purple-600" className="top-0 left-[-10%]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="Features" title="Everything You Need to Dominate Social Media" desc="From AI-powered content creation to deep analytics — SocialPulse AI gives you the tools to grow." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-default"
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 4: Dashboard Showcase ──────────────────────────────────────────

function DashboardShowcaseSection() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const tabs = ["Dashboard", "Analytics", "AI Studio", "Calendar"];

  const previews: Record<string, React.ReactNode> = {
    Dashboard: (
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-4 gap-4">
          {[80, 65, 90, 45].map((v, i) => (
            <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="h-2 w-12 bg-white/20 rounded-full mb-3" />
              <div className="h-8 w-16 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full" />
              <div className="h-2 w-10 bg-white/10 rounded-full mt-2" />
            </div>
          ))}
        </div>
        <div className="h-48 rounded-xl bg-gradient-to-tr from-purple-500/10 via-blue-500/10 to-transparent border border-white/5 p-4">
          <div className="flex gap-4 h-full items-end">
            {[40, 60, 45, 80, 55, 70, 90].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-purple-500/40 to-blue-500/20" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    ),
    Analytics: (
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="h-2 w-16 bg-white/20 rounded-full mb-2" />
            <div className="text-2xl font-bold text-white">263.1K</div>
            <div className="h-1.5 w-full bg-emerald-500/30 rounded-full mt-2" />
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="h-2 w-16 bg-white/20 rounded-full mb-2" />
            <div className="text-2xl font-bold text-white">5.4%</div>
            <div className="h-1.5 w-3/4 bg-purple-500/30 rounded-full mt-2" />
          </div>
        </div>
        <div className="h-36 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/5 flex items-center justify-center">
          <BarChart3 className="w-8 h-8 text-slate-600" />
        </div>
      </div>
    ),
    "AI Studio": (
      <div className="p-6 space-y-4">
        <div className="p-4 rounded-xl bg-white/5 border border-white/5">
          <div className="flex gap-2 mb-3">
            {["Caption", "Hashtags", "Ideas"].map(t => (
              <span key={t} className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">{t}</span>
            ))}
          </div>
          <div className="flex gap-2">
            <div className="flex-1 h-10 rounded-lg bg-white/10 border border-white/5" />
            <div className="w-20 h-10 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600" />
          </div>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
          {["Boost your engagement with these 5 proven strategies...", "Discover the latest trends in AI-powered marketing..."].map((t, i) => (
            <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="h-2 w-full bg-white/10 rounded-full mb-1.5" />
              <div className="h-2 w-3/4 bg-white/5 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    ),
    Calendar: (
      <div className="p-6 space-y-3">
        <div className="grid grid-cols-7 gap-1">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
            <div key={d} className="text-center text-[10px] text-slate-500 py-1">{d}</div>
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className={`aspect-square rounded-lg ${i === 2 ? 'bg-purple-500/20 border border-purple-500/30' : 'bg-white/5 border border-white/5'} p-1`}>
              <div className="text-[10px] text-slate-400">{i + 1}</div>
            </div>
          ))}
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-pink-400" />
          <div className="h-2 flex-1 bg-white/10 rounded-full" />
        </div>
      </div>
    ),
  };

  return (
    <SectionWrapper id="demo">
      <FloatingOrb color="bg-blue-600" className="bottom-0 right-[-10%]" />
      <div className="max-w-5xl mx-auto px-4">
        <SectionTitle label="Platform Preview" title="See SocialPulse AI in Action" desc="Explore our intuitive interface designed for maximum productivity." />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="flex border-b border-white/10">
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 text-sm font-medium transition-all relative ${activeTab === tab ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}>
                {tab}
                {activeTab === tab && <motion.div layoutId="tabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500" />}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              {previews[activeTab]}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 5: How It Works ────────────────────────────────────────────────

function HowItWorksSection() {
  return (
    <SectionWrapper className="bg-gradient-to-b from-transparent via-purple-950/20 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="How It Works" title="Get Started in 4 Simple Steps" desc="From connecting your accounts to watching your engagement grow — we make it effortless." />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-purple-500/50 via-blue-500/50 to-transparent" />
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div key={step.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="relative text-center md:text-left group">
                <motion.div whileHover={{ scale: 1.15, rotate: 5 }} className={`w-16 h-16 mx-auto md:mx-0 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mb-5 shadow-xl shadow-purple-500/20 relative z-10`}>
                  <Icon className="w-7 h-7 text-white" />
                </motion.div>
                <span className="text-xs font-bold text-purple-400 tracking-widest uppercase mb-2 block">Step {step.step}</span>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 6: Analytics Showcase ──────────────────────────────────────────

function AnalyticsShowcaseSection() {
  const data = [
    { month: "Jan", followers: 12000, engagement: 3200, reach: 45000 },
    { month: "Feb", followers: 15000, engagement: 4100, reach: 52000 },
    { month: "Mar", followers: 18000, engagement: 4800, reach: 61000 },
    { month: "Apr", followers: 22000, engagement: 5600, reach: 73000 },
    { month: "May", followers: 28000, engagement: 7200, reach: 89000 },
    { month: "Jun", followers: 35000, engagement: 9100, reach: 105000 },
  ];
  const maxVal = Math.max(...data.flatMap(d => [d.followers, d.engagement, d.reach]));

  return (
    <SectionWrapper>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="Analytics" title="Real-Time Performance Metrics" desc="Track what matters with beautiful, interactive dashboards." />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">Growth Trends</h3>
              <div className="flex gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-400" />Followers</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-400" />Engagement</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />Reach</span>
              </div>
            </div>
            <div className="flex items-end gap-3 h-48">
              {data.map((d, i) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <motion.div initial={{ height: 0 }} whileInView={{ height: `${(d.followers / maxVal) * 100}%` }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.8 }}
                    className="w-full rounded-t-md bg-gradient-to-t from-purple-600/60 to-purple-400/30" />
                  <motion.div initial={{ height: 0 }} whileInView={{ height: `${(d.engagement / maxVal) * 100}%` }} viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.2, duration: 0.8 }}
                    className="w-full rounded-t-md bg-gradient-to-t from-blue-600/60 to-blue-400/30" />
                  <span className="text-[10px] text-slate-500 mt-1">{d.month}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {[
              { label: "Total Followers", value: "103.9K", change: "+12.5%", gradient: "from-purple-600 to-pink-500" },
              { label: "Engagement Rate", value: "5.4%", change: "+0.8%", gradient: "from-blue-600 to-cyan-500" },
              { label: "Total Reach", value: "425.2K", change: "+18.3%", gradient: "from-emerald-600 to-teal-500" },
              { label: "Posts Published", value: "342", change: "+24", gradient: "from-orange-600 to-rose-500" },
            ].map((item) => (
              <motion.div key={item.label} whileHover={{ y: -4 }} className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-3`}>
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <div className="text-2xl font-bold text-white mb-0.5">{item.value}</div>
                <div className="text-xs text-slate-400">{item.label}</div>
                <div className="text-xs text-emerald-400 mt-1">{item.change}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 7: AI Studio Showcase ──────────────────────────────────────────

function AIStudioShowcaseSection() {
  const [demoMode, setDemoMode] = useState<"caption" | "hashtags" | "ideas">("caption");
  const captions = [
    { text: "Unlock your creative potential with these 5 proven strategies that will transform your workflow forever 🚀", score: 92 },
    { text: "Behind every great brand is a story worth telling. Here's how we built ours from the ground up.", score: 88 },
    { text: "The future of marketing is here. Discover how AI is reshaping the way we connect with audiences.", score: 85 },
  ];

  return (
    <SectionWrapper>
      <FloatingOrb color="bg-purple-600" className="top-[-5%] right-[-5%]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="AI Studio" title="Create Content That Stands Out" desc="Generate platform-optimized captions, hashtags, and content ideas in seconds." />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="flex border-b border-white/10">
            {(["caption", "hashtags", "ideas"] as const).map(mode => (
              <button key={mode} onClick={() => setDemoMode(mode)}
                className={`flex-1 py-4 text-sm font-medium capitalize transition-all ${demoMode === mode ? 'text-white bg-white/5' : 'text-slate-500 hover:text-slate-300'}`}>
                {mode === "caption" && <Sparkles className="w-4 h-4 inline mr-1.5" />}
                {mode === "hashtags" && <Hash className="w-4 h-4 inline mr-1.5" />}
                {mode === "ideas" && <Brain className="w-4 h-4 inline mr-1.5" />}
                {mode} Generator
              </button>
            ))}
          </div>
          <div className="p-6">
            <div className="flex gap-3 mb-5">
              <div className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-400 flex-shrink-0" />
                <span className="text-sm text-slate-400">Describe your post topic or niche...</span>
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 rounded-xl">
                <Zap className="w-4 h-4 mr-1.5" /> Generate
              </Button>
            </div>
            <div className="space-y-3">
              {demoMode === "caption" && captions.map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-white/5 border border-white/5 group cursor-default">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm text-slate-300 leading-relaxed flex-1">{c.text}</p>
                    <div className="flex items-center gap-1 text-xs text-emerald-400 flex-shrink-0">
                      <Star className="w-3 h-3" />{c.score}
                    </div>
                  </div>
                </motion.div>
              ))}
              {demoMode === "hashtags" && (
                <div className="flex flex-wrap gap-2">
                  {["#AI", "#SocialMediaMarketing", "#ContentCreation", "#DigitalStrategy", "#GrowthHacking", "#MarketingTips", "#FutureOfWork", "#TechTrends"].map((tag, i) => (
                    <motion.span key={tag} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                      className="px-3 py-1.5 rounded-full text-sm bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/20 text-purple-300 hover:from-purple-500/30 hover:to-blue-500/30 transition-all cursor-default">
                      {tag}
                    </motion.span>
                  ))}
                </div>
              )}
              {demoMode === "ideas" && (
                <div className="space-y-2">
                  {[
                    { title: "5 AI Tools That Will Revolutionize Your Workflow", type: "Educational" },
                    { title: "Behind the Scenes: A Day in the Life of Our Team", type: "Behind the Scenes" },
                    { title: "The Ultimate Guide to Social Media Growth in 2026", type: "Guide" },
                  ].map((idea, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-default">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <Image className="w-5 h-5 text-purple-400 flex-shrink-0" />
                          <span className="text-sm text-slate-300">{idea.title}</span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 flex-shrink-0">{idea.type}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 8: Competitor Analysis ─────────────────────────────────────────

function CompetitorSection() {
  const competitors = [
    { name: "You", color: "from-purple-500 to-blue-500", followers: 85, engagement: 90, growth: 75, content: 88 },
    { name: "ContentKing", color: "from-slate-500 to-slate-600", followers: 92, engagement: 78, growth: 80, content: 70 },
    { name: "SocialAce", color: "from-slate-500 to-slate-600", followers: 65, engagement: 70, growth: 60, content: 75 },
    { name: "ViralHQ", color: "from-slate-500 to-slate-600", followers: 45, engagement: 55, growth: 40, content: 50 },
  ];

  return (
    <SectionWrapper>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="Competitor Analysis" title="Stay Ahead of the Competition" desc="Benchmark your performance and discover winning strategies." />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Brand</th>
                <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Followers</th>
                <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Engagement</th>
                <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Growth</th>
                <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Content</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((c, i) => (
                <motion.tr key={c.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i === 0 ? 'bg-purple-500/5' : ''}`}>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center text-xs font-bold text-white`}>
                        {c.name[0]}
                      </div>
                      <span className={`text-sm font-bold ${i === 0 ? 'text-white' : 'text-slate-400'}`}>{c.name}</span>
                      {i === 0 && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">You</span>}
                    </div>
                  </td>
                  {[c.followers, c.engagement, c.growth, c.content].map((val, j) => (
                    <td key={j} className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-white/5 rounded-full h-2 overflow-hidden">
                          <motion.div initial={{ width: 0 }} whileInView={{ width: `${val}%` }} viewport={{ once: true }} transition={{ delay: i * 0.1 + j * 0.05, duration: 0.8 }}
                            className={`h-full rounded-full ${i === 0 ? 'bg-gradient-to-r from-purple-500 to-blue-500' : 'bg-slate-600'}`} />
                        </div>
                        <span className="text-xs text-slate-400 w-8">{val}%</span>
                      </div>
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 9: Testimonials ────────────────────────────────────────────────

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SectionWrapper className="bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="Testimonials" title="Loved by Social Media Teams Everywhere" desc="Join thousands of happy users who transformed their social media strategy." />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <motion.div animate={{ x: -current * 100 }} transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="flex">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="min-w-full px-4">
                  <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-purple-400/50 mb-4" />
                    <p className="text-lg text-slate-300 leading-relaxed mb-6">&ldquo;{t.content}&rdquo;</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                        {t.avatar}
                      </div>
                      <div>
                        <div className="text-white font-semibold">{t.name}</div>
                        <div className="text-sm text-slate-400">{t.role} at {t.company}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-purple-500 w-8' : 'bg-white/20 hover:bg-white/40'}`} />
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 10: Pricing ────────────────────────────────────────────────────

function PricingSection() {
  return (
    <SectionWrapper id="pricing">
      <FloatingOrb color="bg-blue-600" className="top-[-10%] left-[-5%]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="Pricing" title="Simple, Transparent Pricing" desc="Choose the plan that fits your needs. Upgrade or cancel anytime." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative p-8 rounded-2xl border transition-all ${plan.highlighted ? 'border-purple-500/40 bg-gradient-to-b from-purple-500/10 to-blue-500/5 shadow-xl shadow-purple-500/10' : 'border-white/10 bg-white/5 backdrop-blur-md'}`}>
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-xs font-semibold text-white shadow-lg">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
              <p className="text-sm text-slate-400 mb-4">{plan.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                <span className="text-slate-400 ml-1">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Link href={plan.highlighted ? "/register" : "#pricing"}>
                <Button className={`w-full h-12 rounded-xl text-base font-semibold ${plan.highlighted ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40' : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'}`}>
                  {plan.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 11: FAQ ────────────────────────────────────────────────────────

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle label="FAQ" title="Frequently Asked Questions" desc="Everything you need to know about SocialPulse AI." />
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden">
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left">
                <span className="text-sm font-semibold text-white pr-4">{faq.q}</span>
                {openIndex === i ? <ChevronUp className="w-4 h-4 text-purple-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                    className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 12: Final CTA ─────────────────────────────────────────────────

function FinalCTASection() {
  return (
    <SectionWrapper>
      <FloatingOrb color="bg-purple-600" className="top-[-20%] left-[-10%]" />
      <FloatingOrb color="bg-blue-600" className="bottom-[-20%] right-[-10%]" />
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wider uppercase mb-6">
            <Rocket className="w-3.5 h-3.5" /> Get Started Today
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
            Start Growing Smarter <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">With AI</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            Join thousands of businesses already using SocialPulse AI to transform their social media presence. No credit card required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <GlowButton href="/register" primary>Start Free Trial <Rocket className="w-4 h-4 ml-2" /></GlowButton>
            <GlowButton href="#demo"><Play className="w-4 h-4 mr-2" /> Book a Demo</GlowButton>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

// ─── Section 13: Footer ─────────────────────────────────────────────────────

function FooterSection() {
  const footerLinks = [
    { title: "Product", links: ["Features", "Pricing", "Integrations", "API", "Changelog"] },
    { title: "Company", links: ["About", "Blog", "Careers", "Press", "Partners"] },
    { title: "Support", links: ["Documentation", "Tutorials", "Status", "Contact", "Community"] },
    { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR", "Security"] },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">SocialPulse</span>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">AI-powered social media management platform for modern teams.</p>
            <div className="flex gap-3">
              {[ExternalLink, MessageSquare, Video, GlobeIcon].map((Icon, i) => (
                <Link key={i} href="#" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
          {footerLinks.map(group => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{group.title}</h4>
              <ul className="space-y-2.5">
                {group.links.map(link => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>&copy; 2026 SocialPulse AI. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Navbar ─────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Demo", href: "#demo" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-xl' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">SocialPulse</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link key={link.label} href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-slate-300 hover:text-white">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white h-10 px-5 rounded-xl shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all">
                Start Free Trial
              </Button>
            </Link>
          </div>

          <button className="md:hidden text-slate-400" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl overflow-hidden">
            <div className="px-4 py-4 space-y-2">
              {navLinks.map(link => (
                <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm text-slate-300 hover:bg-white/5 transition-colors">{link.label}</Link>
              ))}
              <hr className="border-white/10 my-3" />
              <Link href="/login" onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 rounded-xl">Sign In</Link>
              <Link href="/register" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white mt-2">Start Free Trial</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <main className="bg-slate-950 min-h-screen overflow-hidden">
      <Navbar />
      <HeroSection />
      <TrustedBySection />
      <FeaturesSection />
      <DashboardShowcaseSection />
      <HowItWorksSection />
      <AnalyticsShowcaseSection />
      <AIStudioShowcaseSection />
      <CompetitorSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTASection />
      <FooterSection />
    </main>
  );
}
