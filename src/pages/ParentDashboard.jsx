import React, { useState } from "react";
import {
  HeartPulse,
  Brain,
  ShieldCheck,
  Home,
  ChevronRight,
  ArrowLeft,
  HelpCircle,
  MessageCircle,
  TrendingUp,
  Activity,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Award,
  User,
  Lock,
  ExternalLink,
} from "lucide-react";

// --- MOCK DATA ---
const childStats = {
  name: "Alex",
  grade: "Grade 5",
  wellbeingScore: 92,
  stressLevel: "Low",
  academicProgress: 78, // overall %
  recentBadges: ["Math Whiz", "Eco-Warrior"],
};

const recommendations = [
  {
    id: 1,
    type: "Activity",
    title: "Nature Walk",
    desc: "Alex has been studying Ecosystems. A 15-min walk reinforces this.",
    icon: <Activity size={18} />,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  {
    id: 2,
    type: "Reading",
    title: "Sci-Fi Novel",
    desc: "Boost creative writing skills by reading 'The Giver' together.",
    icon: <BookOpen size={18} />,
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-100 dark:bg-indigo-900/30",
  },
];

const subjectInsights = [
  { subject: "Mathematics", score: 85, status: "Excellent", trend: "+5%" },
  { subject: "Science", score: 92, status: "Mastery", trend: "+12%" },
  {
    subject: "Language Arts",
    score: 70,
    status: "Needs Support",
    trend: "-2%",
  },
];

const ParentDashboard = () => {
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
          <span className="text-slate-800 dark:text-slate-200">
            Parent Portal
          </span>
        </div>

        <button className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-2 transition-colors">
          <ArrowLeft size={16} /> Back to Website
        </button>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* 1. HERO SECTION: CHILD OVERVIEW */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-indigo-900 dark:bg-black shadow-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 group">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500 rounded-full blur-[120px] opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-rose-500 rounded-full blur-[100px] opacity-20"></div>

          <div className="relative z-10 w-full">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-linear-to-tr from-indigo-400 to-purple-400 p-1">
                <div className="w-full h-full rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                  <User size={32} className="text-slate-500" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                  Hello, <span className="text-indigo-300">Mrs. Sarah</span>
                </h1>
                <p className="text-indigo-100/80 text-sm">
                  Here is the latest update on{" "}
                  <span className="font-bold text-white">
                    {childStats.name}
                  </span>{" "}
                  ({childStats.grade})
                </p>
              </div>
            </div>

            {/* Key Metrics Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-indigo-200 text-xs font-bold uppercase mb-2">
                  <Activity size={14} /> Overall Progress
                </div>
                <div className="text-2xl font-bold text-white">
                  {childStats.academicProgress}%
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-emerald-200 text-xs font-bold uppercase mb-2">
                  <HeartPulse size={14} /> Wellbeing
                </div>
                <div className="text-2xl font-bold text-white">
                  {childStats.wellbeingScore}/100
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-orange-200 text-xs font-bold uppercase mb-2">
                  <Award size={14} /> New Badges
                </div>
                <div className="text-2xl font-bold text-white">
                  {childStats.recentBadges.length}
                </div>
              </div>
              <button className="bg-white text-indigo-900 rounded-2xl p-4 font-bold hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2 shadow-lg">
                Full Report <ExternalLink size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* --- LEFT COLUMN: WELLBEING & RECOMMENDATIONS --- */}
          <div className="lg:col-span-2 space-y-8">
            {/* Wellbeing Monitor */}
            <div className="bg-white dark:bg-slate-900 rounded-4xl p-6 md:p-8 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <HeartPulse className="text-rose-500" /> Mental Health &
                  Wellbeing
                </h3>
                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded-full">
                  Stable Condition
                </span>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Visual Gauge (Simple CSS) */}
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="12"
                      fill="transparent"
                      className="text-slate-100 dark:text-slate-800"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray="351.86"
                      strokeDashoffset="35.18"
                      className="text-rose-500"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-2xl font-bold text-slate-800 dark:text-white">
                      92
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      SCORE
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    Alex is showing high levels of confidence this week. AI
                    noticed slight hesitation in <strong>Language Arts</strong>,
                    but overall stress markers are very low.
                  </p>
                  <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800 flex gap-3">
                    <Brain
                      className="text-indigo-600 dark:text-indigo-400 shrink-0"
                      size={20}
                    />
                    <div>
                      <h5 className="font-bold text-indigo-900 dark:text-indigo-300 text-sm">
                        AI Insight
                      </h5>
                      <p className="text-xs text-indigo-700 dark:text-indigo-400 mt-1">
                        Encourage regular breaks during writing tasks to
                        maintain this positive flow.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                <CheckCircle2 className="text-indigo-600 dark:text-indigo-400" />{" "}
                AI Recommendations for You
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
                  >
                    <div
                      className={`w-10 h-10 rounded-full ${rec.bg} ${rec.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      {rec.icon}
                    </div>
                    <h4 className="font-bold text-slate-800 dark:text-white mb-2">
                      {rec.title}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-snug">
                      {rec.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: ACADEMICS & WALLET --- */}
          <div className="space-y-8">
            {/* Subject Performance List */}
            <div className="bg-white dark:bg-slate-900 rounded-4xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
              <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                <TrendingUp size={20} className="text-orange-500" /> Academic
                Trends
              </h3>
              <div className="space-y-4">
                {subjectInsights.map((sub, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700"
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-800 dark:text-slate-200">
                        {sub.subject}
                      </div>
                      <div
                        className={`text-xs font-bold ${
                          sub.status === "Needs Support"
                            ? "text-orange-500"
                            : "text-emerald-500"
                        }`}
                      >
                        {sub.status}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-700 dark:text-slate-300">
                        {sub.score}%
                      </div>
                      <div
                        className={`text-[10px] ${
                          sub.trend.includes("-")
                            ? "text-rose-500"
                            : "text-emerald-500"
                        }`}
                      >
                        {sub.trend}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Blockchain Credential Wallet */}
            <div className="bg-linear-to-br from-slate-800 to-slate-900 rounded-4xl p-6 text-white relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldCheck size={100} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-emerald-400 font-bold text-sm uppercase tracking-wide">
                  <Lock size={14} /> Secure Vault
                </div>
                <h4 className="text-lg font-bold mb-4">Alex's Credentials</h4>

                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 mb-4">
                  <div className="text-[10px] text-slate-400 uppercase mb-1">
                    Latest Certificate
                  </div>
                  <div className="font-bold text-white flex items-center gap-2">
                    <Award size={16} className="text-yellow-400" /> Math Module
                    5
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Minted: 2 mins ago
                  </div>
                </div>

                <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-bold text-sm transition-colors shadow-lg">
                  View Blockchain Record
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- SUPPORT WIDGET (FLOATING) --- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {showSupport && (
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-72 mb-2 animate-fade-in-up">
            <h5 className="font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
              <HelpCircle size={16} className="text-indigo-500" /> Parent
              Support
            </h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Need to discuss Alex's progress? Our AI Mentor or a human
              counselor is available.
            </p>
            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-colors">
                Chat AI
              </button>
              <button className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-lg hover:bg-slate-200 transition-colors">
                Book Call
              </button>
            </div>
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

export default ParentDashboard;
