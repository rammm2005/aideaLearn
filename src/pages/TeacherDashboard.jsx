import React, { useState } from "react";
import {
  Users,
  BookOpen,
  Brain,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Plus,
  Search,
  MoreVertical,
  FileText,
  Globe2,
  MessageSquare,
  Home,
  ChevronRight,
  ArrowLeft,
  HelpCircle,
  MessageCircle,
  BarChart3,
  Calendar,
} from "lucide-react";

// --- MOCK DATA ---
const classStats = [
  {
    label: "Avg. Engagement",
    value: "88%",
    change: "+2.4%",
    isPositive: true,
    icon: <TrendingUp size={20} />,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    label: "Concept Mastery",
    value: "76%",
    change: "+5.1%",
    isPositive: true,
    icon: <Brain size={20} />,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  {
    label: "Assignments",
    value: "24/28",
    sub: "Submitted",
    icon: <FileText size={20} />,
    color: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-100 dark:bg-purple-900/30",
  },
  {
    label: "At-Risk Students",
    value: "3",
    sub: "Needs Attention",
    isWarning: true,
    icon: <AlertCircle size={20} />,
    color: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-100 dark:bg-rose-900/30",
  },
];

const studentsNeedingHelp = [
  {
    id: 1,
    name: "John Doe",
    issue: "Struggling with Fractions",
    prediction: "Risk of failing module",
    avatar: "JD",
    color: "bg-purple-500",
  },
  {
    id: 2,
    name: "Sarah Smith",
    issue: "Low engagement in Science",
    prediction: "Needs motivation",
    avatar: "SS",
    color: "bg-orange-500",
  },
  {
    id: 3,
    name: "Michael B.",
    issue: "Incomplete Homework",
    prediction: "Check home support",
    avatar: "MB",
    color: "bg-blue-500",
  },
];

const activeModules = [
  {
    id: 1,
    title: "Advanced Algebra",
    category: "Math",
    completion: 65,
    difficulty: "High (Adaptive)",
    status: "Active",
  },
  {
    id: 2,
    title: "Ecosystems VR",
    category: "Science",
    completion: 90,
    difficulty: "Medium",
    status: "Reviewing",
  },
  {
    id: 3,
    title: "Global Citizenship",
    category: "Social",
    completion: 45,
    difficulty: "Low",
    status: "Active",
  },
];

const TeacherDashboard = () => {
  const [showSupport, setShowSupport] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 p-6 md:p-8 font-sans text-slate-800 dark:text-slate-100 animate-fade-in relative">
      {/* --- TOP NAVIGATION / BREADCRUMBS --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
          <button className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1">
            <Home size={16} /> Home
          </button>
          <ChevronRight size={14} />
          <span className="text-slate-800 dark:text-slate-200">
            Educator Hub
          </span>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <button className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-2 transition-colors px-4">
            <ArrowLeft size={16} /> Exit
          </button>
          <button className="flex-1 md:flex-none bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none flex items-center justify-center gap-2">
            <Plus size={18} /> Create Assignment
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* 1. HERO SECTION: CLASS OVERVIEW */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-indigo-900 dark:bg-black shadow-2xl p-8 md:p-10 group">
          {/* Decor */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-linear-to-b from-purple-500 to-indigo-600 rounded-full blur-[100px] opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-indigo-950/50 to-transparent"></div>

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                  Class 5-A
                </span>
                <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>{" "}
                  Live
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
                Good Morning,{" "}
                <span className="text-indigo-300">Mr. Tanaka</span>
              </h1>
              <p className="text-indigo-100/80 max-w-xl text-sm md:text-base">
                AI Analysis: Your class is showing high engagement in{" "}
                <strong>Global Projects</strong>. Consider reviewing{" "}
                <strong>Fraction Logic</strong> with the identified at-risk
                group.
              </p>
            </div>

            <div className="flex gap-2">
              <button className="p-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-white backdrop-blur-md transition-colors">
                <Calendar size={20} />
              </button>
              <button className="px-4 py-3 bg-white text-indigo-900 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors flex items-center gap-2">
                View Full Report <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* 2. STATS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {classStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}
                >
                  {stat.icon}
                </div>
                {stat.change && (
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-full ${
                      stat.isPositive
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {stat.change}
                  </span>
                )}
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                  {stat.label}
                </p>
                <h3
                  className={`text-2xl font-extrabold ${
                    stat.isWarning
                      ? "text-rose-600 dark:text-rose-400"
                      : "text-slate-800 dark:text-white"
                  }`}
                >
                  {stat.value}
                </h3>
                {stat.sub && (
                  <p className="text-xs text-slate-400">{stat.sub}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* --- LEFT COLUMN: CURRICULUM & GLOBAL --- */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Modules Table */}
            <div className="bg-white dark:bg-slate-900 rounded-4xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <BookOpen
                    className="text-indigo-600 dark:text-indigo-400"
                    size={20}
                  />{" "}
                  Active Curriculum
                </h3>
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 transition-colors">
                  <MoreVertical size={18} />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 uppercase font-bold text-xs">
                    <tr>
                      <th className="px-6 py-4">Module Name</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Completion</th>
                      <th className="px-6 py-4">AI Difficulty</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeModules.map((mod) => (
                      <tr
                        key={mod.id}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">
                          {mod.title}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                              mod.category === "Math"
                                ? "bg-blue-100 text-blue-700"
                                : mod.category === "Science"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-purple-100 text-purple-700"
                            }`}
                          >
                            {mod.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-20 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                              <div
                                style={{ width: `${mod.completion}%` }}
                                className={`h-full rounded-full ${
                                  mod.completion > 80
                                    ? "bg-emerald-500"
                                    : mod.completion > 50
                                    ? "bg-blue-500"
                                    : "bg-orange-500"
                                }`}
                              ></div>
                            </div>
                            <span className="text-xs font-medium dark:text-slate-400">
                              {mod.completion}%
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-orange-500 font-medium text-xs">
                          {mod.difficulty}
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline text-xs">
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Global Synergy Card */}
            <div className="relative overflow-hidden rounded-4xl bg-linear-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-xl">
              <div className="absolute top-0 right-0 p-8 opacity-20">
                <Globe2 size={140} />
              </div>
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <Globe2 size={24} /> Global Synergy Project
                  </h3>
                  <p className="text-blue-100 text-sm mb-4 max-w-md">
                    Your class is collaborating with{" "}
                    <strong>Tokyo International School</strong> on "Sustainable
                    Cities".
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full border-2 border-indigo-500 bg-slate-200"
                        ></div>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-blue-200">
                      +24 Students Online
                    </span>
                  </div>
                </div>
                <button className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg">
                  Enter Virtual Room
                </button>
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: AI INSIGHTS & STUDENTS --- */}
          <div className="space-y-8">
            {/* Needs Attention List */}
            <div className="bg-white dark:bg-slate-900 rounded-4xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <AlertCircle className="text-rose-500" size={20} /> Needs
                  Support
                </h3>
                <span className="bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-xs font-bold px-2 py-1 rounded-full">
                  High Priority
                </span>
              </div>

              <div className="space-y-4">
                {studentsNeedingHelp.map((student) => (
                  <div
                    key={student.id}
                    className="flex gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-900/10 border border-transparent hover:border-rose-100 dark:hover:border-rose-900/30 transition-all cursor-pointer group"
                  >
                    <div
                      className={`w-10 h-10 rounded-full ${student.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}
                    >
                      {student.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                        {student.name}
                      </h4>
                      <p className="text-xs text-rose-500 font-medium mb-1">
                        {student.issue}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 italic">
                        AI: {student.prediction}
                      </p>
                    </div>
                    <div className="ml-auto flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ChevronRight
                        size={16}
                        className="text-slate-300 dark:text-slate-600"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors">
                View All Students
              </button>
            </div>

            {/* AI Teaching Assistant */}
            <div className="bg-linear-to-b from-indigo-50 to-white dark:from-slate-800 dark:to-slate-900 p-6 rounded-4xl border border-indigo-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-600 text-white rounded-lg shadow-md">
                  <Brain size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-indigo-900 dark:text-indigo-100 text-sm">
                    AI Teaching Assistant
                  </h4>
                  <span className="text-[10px] text-indigo-500 dark:text-indigo-400 font-bold uppercase">
                    Online
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                "I've generated 3 personalized practice sheets for the students
                struggling with Algebra. Would you like to review them?"
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button className="py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                  Review Later
                </button>
                <button className="py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors shadow-md">
                  Approve & Send
                </button>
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
              <HelpCircle size={16} className="text-indigo-500" /> IT Support
            </h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              System issues or grade sync problems?
            </p>
            <button className="w-full py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-colors">
              Open Ticket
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

export default TeacherDashboard;
