import React, { useState } from "react";
import {
  Brain,
  BookOpen,
  Gamepad2,
  ShieldCheck,
  Zap,
  Award,
  Calculator,
  FlaskConical,
  PenTool,
  Users,
  Globe2,
  CheckCircle2,
  TrendingUp,
  Clock,
  ChevronRight,
  Star,
  Flame,
  Lock,
  Home,
  HelpCircle,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

// --- MOCK DATA ---
const subjects = [
  {
    id: 1,
    title: "Mathematics",
    level: "Grade 5",
    topic: "Fractions & Decimals",
    progress: 75,
    color: "text-blue-600 dark:text-blue-400",
    bgIcon: "bg-blue-100 dark:bg-blue-900/30",
    barColor: "bg-blue-600",
    icon: <Calculator size={22} />,
  },
  {
    id: 2,
    title: "Science",
    level: "Grade 5",
    topic: "Water Cycle & Ecosystems",
    progress: 40,
    color: "text-emerald-600 dark:text-emerald-400",
    bgIcon: "bg-emerald-100 dark:bg-emerald-900/30",
    barColor: "bg-emerald-600",
    icon: <FlaskConical size={22} />,
  },
  {
    id: 3,
    title: "Language Arts",
    level: "Grade 5",
    topic: "Creative Storytelling",
    progress: 92,
    color: "text-orange-600 dark:text-orange-400",
    bgIcon: "bg-orange-100 dark:bg-orange-900/30",
    barColor: "bg-orange-600",
    icon: <PenTool size={22} />,
  },
  {
    id: 4,
    title: "Global Citizen",
    level: "All Ages",
    topic: "SDG 13: Climate Action",
    progress: 25,
    color: "text-indigo-600 dark:text-indigo-400",
    bgIcon: "bg-indigo-100 dark:bg-indigo-900/30",
    barColor: "bg-indigo-600",
    icon: <Globe2 size={22} />,
  },
];

const activeQuests = [
  {
    title: "Eco-Warrior",
    desc: "Complete 3 Science quizzes to save the virtual forest.",
    xp: "+500 XP",
    icon: <Globe2 size={20} />,
    theme: "from-emerald-500 to-teal-400",
  },
  {
    title: "Algebra Master",
    desc: "Get a perfect score on today's math sprint.",
    xp: "+750 XP",
    icon: <Brain size={20} />,
    theme: "from-purple-500 to-indigo-500",
  },
];

const StudentDashboard = () => {
  const [showSupport, setShowSupport] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 p-6 md:p-8 font-sans text-slate-800 dark:text-slate-100 animate-fade-in relative">
      {/* --- TOP NAVIGATION / BREADCRUMBS --- */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
          <button className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1">
            <Home size={16} /> Home
          </button>
          <ChevronRight size={14} />
          <span className="text-slate-800 dark:text-slate-200">Dashboard</span>
        </div>

        {/* Quick Action: Back to Site / Logout */}
        <button className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-2 transition-colors">
          <ArrowLeft size={16} /> Back to Website
        </button>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* 1. HERO SECTION: AI ADAPTIVE */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 dark:bg-black shadow-2xl group">
          {/* Abstract Backgrounds */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-linear-to-br from-indigo-600 to-purple-600 rounded-full blur-[120px] opacity-60 -translate-y-1/2 translate-x-1/3 group-hover:opacity-80 transition-opacity duration-700"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-linear-to-tr from-emerald-600 to-teal-500 rounded-full blur-[100px] opacity-40 translate-y-1/3 -translate-x-1/4"></div>

          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-wide shadow-lg">
                <Brain size={14} className="text-indigo-300 animate-pulse" />
                <span>AI ADAPTIVE MODE: ACTIVE</span>
              </div>

              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  Welcome back,{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-300 to-purple-300">
                    Alex!
                  </span>
                </h1>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Your AI Tutor noticed you're excelling in{" "}
                  <span className="text-emerald-300 font-bold">Science</span>.
                  Let's balance your flow state with a quick{" "}
                  <span className="text-white font-bold border-b-2 border-indigo-500">
                    Math Challenge
                  </span>{" "}
                  regarding Fractions.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-105 transition-all flex items-center gap-2">
                  <Zap size={20} className="fill-yellow-400 text-yellow-400" />
                  Start Math Challenge
                </button>
                <button className="px-8 py-4 bg-slate-800/50 text-white border border-slate-700 rounded-2xl font-bold hover:bg-slate-800 transition-all backdrop-blur-md">
                  View Daily Missions
                </button>
              </div>
            </div>

            {/* 3D Illustration / Visual */}
            <div className="hidden lg:block relative">
              <div className="w-64 h-64 bg-linear-to-tr from-white/10 to-white/5 backdrop-blur-2xl rounded-full border border-white/10 shadow-2xl flex items-center justify-center animate-float">
                <Calculator
                  size={80}
                  className="text-indigo-300 drop-shadow-[0_0_15px_rgba(165,180,252,0.6)]"
                />
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 p-4 bg-slate-800 rounded-2xl shadow-xl border border-slate-700 animate-bounce-slow">
                <Star size={24} className="text-yellow-400 fill-yellow-400" />
              </div>
              <div className="absolute bottom-4 -left-10 p-3 bg-white dark:bg-slate-800 rounded-xl shadow-xl flex items-center gap-2 animate-pulse-slow">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-xs font-bold dark:text-white">
                  AI Online
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* --- LEFT COLUMN: CONTENT --- */}
          <div className="lg:col-span-2 space-y-8">
            {/* Section: Subjects */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                  <BookOpen className="text-indigo-600 dark:text-indigo-400" />{" "}
                  My Curriculum
                </h2>
                <button className="text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  View All
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {subjects.map((sub) => (
                  <div
                    key={sub.id}
                    className="group relative bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl ${sub.bgIcon} ${sub.color} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}
                      >
                        {sub.icon}
                      </div>
                      <div className="px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-full border border-slate-100 dark:border-slate-700 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {sub.level}
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {sub.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-1">
                      {sub.topic}
                    </p>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-slate-400">Progress</span>
                        <span className={sub.color}>{sub.progress}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${sub.progress}%` }}
                          className={`h-full rounded-full ${sub.barColor} shadow-[0_0_10px_rgba(0,0,0,0.1)] group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all duration-1000`}
                        ></div>
                      </div>
                    </div>

                    <div className="absolute top-1/2 right-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all">
                      <ChevronRight className="text-slate-300 dark:text-slate-600" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section: Gamification */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3 mb-6">
                <Gamepad2 className="text-orange-500" /> Active Quests
              </h2>
              <div className="grid gap-4">
                {activeQuests.map((quest, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-slate-900 rounded-3xl p-2 pr-6 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4 group hover:border-indigo-100 dark:hover:border-indigo-900 transition-colors"
                  >
                    <div
                      className={`w-20 h-20 rounded-2xl bg-linear-to-br ${quest.theme} flex items-center justify-center text-white shadow-lg shrink-0 group-hover:scale-105 transition-transform`}
                    >
                      {quest.icon}
                    </div>
                    <div className="flex-1 py-2">
                      <h4 className="font-bold text-slate-800 dark:text-white text-lg mb-1">
                        {quest.title}
                      </h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {quest.desc}
                      </p>
                    </div>
                    <div className="hidden sm:block text-right">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Reward
                      </div>
                      <div className="px-3 py-1 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border border-yellow-200 dark:border-yellow-700 rounded-lg font-bold shadow-sm">
                        {quest.xp}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: STATS & WALLET --- */}
          <div className="space-y-8">
            {/* Stats Card */}
            <div className="bg-white dark:bg-slate-900 rounded-4xl p-6 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50">
              <h3 className="font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <TrendingUp
                  size={20}
                  className="text-indigo-600 dark:text-indigo-400"
                />{" "}
                Learning Stats
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-700 text-orange-500 rounded-xl shadow-sm">
                      <Flame size={20} fill="currentColor" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase">
                        Streak
                      </p>
                      <p className="font-bold text-slate-800 dark:text-slate-100">
                        12 Days
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-700 text-purple-500 rounded-xl shadow-sm">
                      <Award size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase">
                        Total XP
                      </p>
                      <p className="font-bold text-slate-800 dark:text-slate-100">
                        2,450
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                    Global Rank
                  </span>
                  <Globe2 size={16} className="text-indigo-300" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  You are in the{" "}
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    Top 15%
                  </span>
                  !
                </p>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-indigo-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Blockchain Wallet Card */}
            <div className="relative overflow-hidden rounded-4xl bg-linear-to-b from-emerald-600 to-teal-700 p-6 text-white shadow-xl shadow-emerald-200 dark:shadow-none">
              {/* Decorative Pattern */}
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldCheck size={120} />
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4 font-bold text-emerald-100">
                  <Lock size={18} /> Credential Wallet
                </div>
                <p className="text-sm text-emerald-100/80 mb-6 leading-relaxed">
                  Your certificates are secured on the blockchain forever.
                  Immutable and yours to keep.
                </p>

                <div className="bg-black/20 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between gap-2 group cursor-pointer hover:bg-black/30 transition-colors">
                  <div>
                    <div className="text-[10px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                      Wallet ID
                    </div>
                    <code className="text-sm font-mono tracking-wide">
                      0x89...2A1b
                    </code>
                  </div>
                  <CheckCircle2 size={18} className="text-emerald-400" />
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-emerald-200 uppercase tracking-wider">
                    Network Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Next Up / Schedule */}
            <div className="bg-white dark:bg-slate-900 rounded-4xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
              <h4 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Clock size={18} className="text-slate-400" /> Up Next
              </h4>
              <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <div className="flex flex-col items-center justify-center px-4 border-r border-slate-200 dark:border-slate-600">
                  <span className="text-[10px] font-bold text-slate-400">
                    PM
                  </span>
                  <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                    02:00
                  </span>
                </div>
                <div>
                  <h5 className="font-bold text-slate-800 dark:text-white text-sm">
                    Live Geometry Quiz
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Zoom • Mr. Tanaka
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- SUPPORT WIDGET (FLOATING) --- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {showSupport && (
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-64 mb-2 animate-fade-in-up">
            <h5 className="font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
              <HelpCircle size={16} /> Need Help?
            </h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Stuck on a problem or found a bug? Chat with our support AI.
            </p>
            <button className="w-full py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-colors">
              Start Chat
            </button>
          </div>
        )}

        <button
          onClick={() => setShowSupport(!showSupport)}
          className="p-4 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 hover:scale-110 transition-all focus:outline-none focus:ring-4 focus:ring-indigo-300"
          aria-label="Support"
        >
          <MessageCircle size={24} />
        </button>
      </div>
    </div>
  );
};

export default StudentDashboard;
