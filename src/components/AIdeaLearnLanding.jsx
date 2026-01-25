/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import {
  Brain,
  ShieldCheck,
  Gamepad2,
  HeartPulse,
  Globe2,
  Users,
  ChevronRight,
  Play,
  Menu,
  X,
  CheckCircle2,
  Lock,
  Sparkles,
  Sun,
  Moon,
  BarChart3,
  Clock,
  MessageSquare,
  LayoutDashboard,
  Search,
  Star,
  ArrowRight,
  HelpCircle,
  Zap,
  Mail,
  Leaf,
  Cpu,
  Network,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Games from "../pages/games";

// --- KOMPONEN LOGIN MODAL (UPDATED) ---
const LoginModal = ({ isOpen, onClose, isDark }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState("role"); // 'role' or 'form'
  const [selectedRole, setSelectedRole] = useState(null);
  const [isLogin, setIsLogin] = useState(true); // Toggle Login vs Signup

  if (!isOpen) return null;

  const roles = [
    {
      id: "student",
      label: "Student",
      desc: "Gamified Learning",
      icon: <Gamepad2 size={24} />,
      color: "from-indigo-500 to-purple-600",
      bg: "bg-indigo-50 dark:bg-indigo-900/20",
      border: "border-indigo-200 dark:border-indigo-800",
      text: "text-indigo-600 dark:text-indigo-300",
    },
    {
      id: "parent",
      label: "Parent",
      desc: "Monitor Growth",
      icon: <HeartPulse size={24} />,
      color: "from-rose-500 to-orange-500",
      bg: "bg-rose-50 dark:bg-rose-900/20",
      border: "border-rose-200 dark:border-rose-800",
      text: "text-rose-600 dark:text-rose-300",
    },
    {
      id: "teacher",
      label: "Educator",
      desc: "Manage Class",
      icon: <Users size={24} />,
      color: "from-emerald-500 to-teal-500",
      bg: "bg-emerald-50 dark:bg-emerald-900/20",
      border: "border-emerald-200 dark:border-emerald-800",
      text: "text-emerald-600 dark:text-emerald-300",
    },
  ];

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setStep("form");
  };

  // --- LOGIC LOGIN MOCKUP UPDATED HERE ---
  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Tutup Modal
    onClose();

    // 2. Direct Redirect ke Route Dashboard sesuai Role
    if (selectedRole.id === "student") {
      navigate("/dashboard/student");
    } else if (selectedRole.id === "parent") {
      navigate("/dashboard/parent");
    } else if (selectedRole.id === "teacher") {
      navigate("/dashboard/teacher");
    }
  };
  // ---------------------------------------

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Card */}
      <div
        className={`relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden transform transition-all animate-in zoom-in-95 duration-300 border border-slate-100 dark:border-slate-800`}
      >
        {/* Header Decor */}
        <div
          className={`h-2 w-full bg-linear-to-r ${
            selectedRole
              ? selectedRole.color
              : "from-indigo-500 via-purple-500 to-pink-500"
          }`}
        ></div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors bg-slate-100 dark:bg-slate-800 rounded-full"
        >
          <X size={18} />
        </button>

        <div className="p-8">
          {/* STEP 1: PILIH ROLE */}
          {step === "role" && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Welcome to AIdeaLearn
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Choose your profile to continue
                </p>
              </div>

              <div className="grid gap-3">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => handleRoleSelect(role)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${role.bg} ${role.border} group`}
                  >
                    <div
                      className={`p-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm ${role.text}`}
                    >
                      {role.icon}
                    </div>
                    <div className="text-left">
                      <div
                        className={`font-bold text-lg ${
                          isDark ? "text-white" : "text-slate-800"
                        }`}
                      >
                        {role.label}
                      </div>
                      <div className="text-xs opacity-70 dark:text-slate-300">
                        {role.desc}
                      </div>
                    </div>
                    <ChevronRight
                      className={`ml-auto opacity-0 group-hover:opacity-100 transition-opacity ${role.text}`}
                    />
                  </button>
                ))}
              </div>

              <div className="text-center mt-4">
                <p className="text-xs text-slate-400">
                  By joining, you agree to our Terms & Privacy Policy.
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: FORM LOGIN (MOCKUP) */}
          {step === "form" && selectedRole && (
            <div className="animate-in slide-in-from-right-8 duration-300">
              <button
                onClick={() => setStep("role")}
                className="flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mb-6 transition-colors"
              >
                <ArrowLeft size={14} /> Change Role
              </button>

              <div className="text-center mb-8">
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl bg-linear-to-br ${selectedRole.color} flex items-center justify-center text-white shadow-lg mb-4`}
                >
                  {selectedRole.icon}
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {isLogin ? "Welcome Back!" : "Create Account"}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  {isLogin
                    ? `Login as ${selectedRole.label}`
                    : `Join as a ${selectedRole.label}`}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-1 ml-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                    placeholder="name@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-1 ml-1">
                    Password
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                    placeholder="••••••••"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] bg-linear-to-r ${selectedRole.color}`}
                >
                  {isLogin ? "Sign In" : "Get Started"}
                </button>
              </form>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors"
                >
                  {isLogin
                    ? "Don't have an account? Sign up"
                    : "Already have an account? Sign in"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- LANDING PAGE UTAMA ---
const AIdeaLearnLanding = () => {
  const navigate = useNavigate();

  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("student");

  // State Modal
  const [quizOpen, setQuizOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false); // State untuk Login Modal

  // Quiz State
  const [quizStep, setQuizStep] = useState(0);
  const [quizResult, setQuizResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Scroll Handler
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Theme Classes
  const theme = {
    bg: isDark ? "bg-slate-950" : "bg-slate-50",
    navBg: isDark ? "bg-slate-950/80" : "bg-white/80",
    text: isDark ? "text-slate-100" : "text-slate-900",
    textMuted: isDark ? "text-slate-400" : "text-slate-600",
    cardBg: isDark
      ? "bg-slate-900 border-slate-800"
      : "bg-white border-slate-200",
    accent: "text-indigo-500",
    accentBg: isDark ? "bg-indigo-500/20" : "bg-indigo-50",
  };

  // Mock Assessment Data
  const questions = [
    {
      q: "When learning something new, I prefer to:",
      options: [
        "Watch a video or look at diagrams",
        "Listen to a podcast or lecture",
        "Try it out hands-on immediately",
      ],
    },
    {
      q: "I lose focus when:",
      options: [
        "The page is full of just text",
        "There is too much background noise",
        "I have to sit still for too long",
      ],
    },
    {
      q: "My favorite type of game is:",
      options: [
        "Puzzles & Visual Mysteries",
        "Story-driven RPGs",
        "Action & Reflex Challenges",
      ],
    },
  ];

  const handleQuizAnswer = (index) => {
    if (quizStep < questions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        // Simple mock logic for result
        const styles = [
          "Visual Learner",
          "Auditory Learner",
          "Kinesthetic Learner",
        ];
        setQuizResult(styles[index]); // Just taking the last answer for demo simplicity
      }, 2000);
    }
  };

  const resetQuiz = () => {
    setQuizOpen(false);
    setQuizStep(0);
    setQuizResult(null);
  };

  // --- COMPONENT: DASHBOARD PREVIEWS ---
  const renderDashboardPreview = () => {
    // Shared UI Wrapper
    const DashboardWrapper = ({ children, title, user }) => (
      <div
        className={`w-full h-full rounded-2xl overflow-hidden border ${
          isDark ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"
        } shadow-2xl flex flex-col transition-all duration-500`}
      >
        {/* Fake Browser/App Header */}
        <div
          className={`px-4 py-3 border-b ${
            isDark
              ? "border-slate-800 bg-slate-900"
              : "border-slate-100 bg-slate-50"
          } flex justify-between items-center`}
        >
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
          </div>
          <div
            className={`text-xs font-mono opacity-50 flex items-center gap-2`}
          >
            <Lock className="w-3 h-3" /> app.aidealearn.io/{title.toLowerCase()}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] text-white font-bold">
              {user}
            </div>
          </div>
        </div>
        {/* Dashboard Content */}
        <div className="flex-1 p-4 md:p-6 overflow-hidden relative">
          {children}
        </div>
      </div>
    );

    if (activeTab === "student") {
      return (
        <DashboardWrapper title="StudentHub" user="ST">
          <div className="grid grid-cols-12 gap-4 h-full">
            {/* Sidebar */}
            <div className="col-span-2 hidden md:flex flex-col gap-4 text-xs font-medium opacity-60">
              <div className="p-2 rounded bg-indigo-500/10 text-indigo-500 flex gap-2 items-center">
                <LayoutDashboard size={14} /> Dashboard
              </div>
              <div className="p-2 flex gap-2 items-center">
                <Gamepad2 size={14} /> Quests
              </div>
              <div className="p-2 flex gap-2 items-center">
                <Globe2 size={14} /> Global
              </div>
            </div>
            {/* Main Area */}
            <div className="col-span-12 md:col-span-7 flex flex-col gap-4">
              {/* Welcome Banner */}
              <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-xl p-4 text-white relative overflow-hidden shrink-0">
                <div className="relative z-10">
                  <h4 className="font-bold text-lg">Hi, Alex! 👋</h4>
                  <p className="text-xs opacity-90 mb-3">
                    Today's Mission: collaborate with peers from Japan on
                    "Eco-City Design".
                  </p>
                  <button className="bg-white/20 hover:bg-white/30 text-white text-xs px-3 py-1.5 rounded-lg backdrop-blur-sm transition-colors">
                    Start Global Quest
                  </button>
                </div>
                <Globe2 className="absolute -bottom-2.5 -right-2.5 w-24 h-24 text-white/10 rotate-12" />
              </div>

              {/* K-12 Subjects List (UPDATED SECTION) */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-3">
                <div className="flex justify-between items-center">
                  <h5 className="font-bold text-sm">My Learning Path (K-12)</h5>
                  <span className="text-[10px] opacity-60 hover:text-indigo-500 cursor-pointer">
                    View Curriculum
                  </span>
                </div>

                {[
                  {
                    title: "Mathematics",
                    topic: "Algebra & Logic",
                    progress: 78,
                    icon: <Brain size={14} />,
                    color: "text-blue-500 bg-blue-500/10",
                    bar: "bg-blue-500",
                  },
                  {
                    title: "Science",
                    topic: "Photosynthesis & Ecosystems",
                    progress: 45,
                    icon: <Leaf size={14} />,
                    color: "text-emerald-500 bg-emerald-500/10",
                    bar: "bg-emerald-500",
                  },
                  {
                    title: "Language Arts",
                    topic: "Creative Writing",
                    progress: 92,
                    icon: <MessageSquare size={14} />,
                    color: "text-orange-500 bg-orange-500/10",
                    bar: "bg-orange-500",
                  },
                  {
                    title: "Social Studies",
                    topic: "World Geography",
                    progress: 30,
                    icon: <Globe2 size={14} />,
                    color: "text-purple-500 bg-purple-500/10",
                    bar: "bg-purple-500",
                  },
                ].map((subject, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border ${
                      isDark
                        ? "border-slate-700 bg-slate-800/50"
                        : "border-slate-100 bg-white"
                    } flex items-center gap-3 group cursor-pointer hover:border-indigo-500/30 transition-all`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${subject.color}`}
                    >
                      {subject.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs font-bold">
                          {subject.title}
                        </span>
                        <span className="text-[10px] opacity-60">
                          {subject.progress}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${subject.progress}%` }}
                          className={`h-full rounded-full ${subject.bar}`}
                        ></div>
                      </div>
                    </div>
                    <ChevronRight
                      size={14}
                      className="opacity-0 group-hover:opacity-50 transition-opacity"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Panel */}
            <div className="col-span-12 md:col-span-3 flex flex-col gap-3">
              <div
                className={`h-full rounded-xl border ${
                  isDark
                    ? "border-slate-700 bg-slate-800/50"
                    : "border-slate-100 bg-slate-50"
                } p-3 flex flex-col`}
              >
                <div className="text-xs font-bold mb-2 flex items-center gap-2">
                  <Zap size={12} /> Daily Streak
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl font-bold text-orange-500">12</span>
                  <span className="text-[10px] opacity-60 uppercase">Days</span>
                </div>

                <div className="mt-auto">
                  <div className="text-xs font-bold mb-2 flex items-center gap-2">
                    <Clock size={12} /> Up Next
                  </div>
                  <div
                    className={`p-2 rounded-lg ${
                      isDark ? "bg-slate-700" : "bg-slate-100"
                    } text-[10px]`}
                  >
                    <div className="font-bold">Live Quiz: Geometry</div>
                    <div className="opacity-60">Starts in 15 mins</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DashboardWrapper>
      );
    }

    if (activeTab === "parent") {
      return (
        <DashboardWrapper title="ParentInsight" user="PA">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full items-center">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className={`font-bold ${theme.text}`}>Knowledge Map</h4>
                <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">
                  Holistic Growth
                </span>
              </div>
              {/* Fake Graph */}
              <div className="h-32 w-full relative flex items-end justify-between px-2 gap-2">
                {[40, 65, 50, 80, 75, 90, 85].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className="w-full bg-indigo-500 rounded-t-md opacity-80 hover:opacity-100 transition-opacity relative group"
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {h}%
                    </div>
                  </div>
                ))}
              </div>
              <p className={`text-xs ${theme.textMuted}`}>
                Analysis: Alex is developing strong "Global Citizenship" skills
                through recent collaborative projects.
              </p>
            </div>

            <div
              className={`p-4 rounded-xl border ${
                isDark
                  ? "border-slate-700 bg-slate-800/30"
                  : "border-slate-100 bg-slate-50"
              } space-y-3`}
            >
              <div className="flex items-center gap-2 mb-2">
                <HeartPulse className="text-rose-500 w-5 h-5" />
                <span className="font-bold text-sm">Wellbeing Monitor</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span>Stress Level</span>
                <span className="text-emerald-500 font-bold">Optimal</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="w-[20%] h-full bg-emerald-500"></div>
              </div>
              <div className="p-2 bg-indigo-500/10 rounded-lg text-[10px] flex gap-2">
                <Sparkles size={14} className="text-indigo-500" />
                <span>AI Tip: Encourage a 15-min nature walk.</span>
              </div>
            </div>
          </div>
        </DashboardWrapper>
      );
    }

    if (activeTab === "teacher") {
      return (
        <DashboardWrapper title="EducatorPro" user="TC">
          <div className="flex flex-col gap-4 h-full">
            <div className="flex justify-between items-end border-b border-slate-700/10 pb-2">
              <div>
                <h4 className="font-bold text-sm">Class 5-A Synergy</h4>
                <p className="text-[10px] opacity-60">
                  Cross-cultural engagement tracking
                </p>
              </div>
              <button className="text-[10px] bg-indigo-600 text-white px-3 py-1 rounded-full">
                View Global Projects
              </button>
            </div>

            <div className="space-y-3">
              {/* Student Row 1 */}
              <div
                className={`flex items-center justify-between p-2 rounded-lg ${
                  isDark ? "bg-slate-800" : "bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-xs text-white">
                    JD
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">John Doe</span>
                    <span className="text-[10px] text-orange-400">
                      Needs Support: SDG 4 Topic
                    </span>
                  </div>
                </div>
                <ChevronRight size={14} className="opacity-50" />
              </div>
              {/* Student Row 2 */}
              <div
                className={`flex items-center justify-between p-2 rounded-lg ${
                  isDark ? "bg-slate-800" : "bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-xs text-white">
                    SA
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">Sarah A.</span>
                    <span className="text-[10px] text-emerald-500">
                      Leading: Climate Action
                    </span>
                  </div>
                </div>
                <ChevronRight size={14} className="opacity-50" />
              </div>
            </div>

            <div className="mt-auto p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg flex gap-2 items-start">
              <Globe2 size={16} className="text-indigo-500 shrink-0 mt-0.5" />
              <p className="text-[10px]">
                <span className="font-bold">System Alert:</span> Partner class
                in Finland is online. Initiating shared whiteboard session.
              </p>
            </div>
          </div>
        </DashboardWrapper>
      );
    }
  };

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-500 ${theme.bg} ${theme.text} overflow-x-hidden selection:bg-indigo-500 selection:text-white`}
    >
      {/* --- LOGIN MODAL --- */}
      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        isDark={isDark}
      />

      {/* --- NAVIGATION --- */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? theme.navBg + " backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-linear-to-tr from-indigo-600 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg transform rotate-3 hover:rotate-0 transition-transform">
              Ai
            </div>
            <span
              className={`text-xl md:text-2xl font-bold tracking-tight ${theme.text}`}
            >
              AIdeaLearn
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a
              href="#vision"
              className={`hover:text-indigo-500 transition-colors ${theme.textMuted}`}
            >
              Vision
            </a>
            <a
              href="#technology"
              className={`hover:text-indigo-500 transition-colors ${theme.textMuted}`}
            >
              Technology
            </a>
            <a
              href="#ecosystem"
              className={`hover:text-indigo-500 transition-colors ${theme.textMuted}`}
            >
              Ecosystem
            </a>
            <a
              href="#impact"
              className={`hover:text-indigo-500 transition-colors ${theme.textMuted}`}
            >
              Global Impact
            </a>

            <div className="w-px h-4 bg-slate-300 dark:bg-slate-700 mx-2"></div>

            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full ${
                isDark
                  ? "bg-slate-800 text-yellow-400"
                  : "bg-slate-100 text-slate-600"
              } hover:scale-110 transition-transform`}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Login Button */}
            <button
              onClick={() => setLoginOpen(true)}
              className="font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 transition-colors"
            >
              Log In
            </button>

            <button
              onClick={() => setQuizOpen(true)}
              className="px-5 py-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg shadow-indigo-600/20 flex items-center gap-2"
            >
              <Sparkles size={16} />
              AI Assessment
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden gap-4">
            <button onClick={() => setIsDark(!isDark)}>
              {isDark ? (
                <Sun size={20} className="text-yellow-400" />
              ) : (
                <Moon size={20} />
              )}
            </button>
            <button
              className={theme.text}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden">
        {/* Animated Background Gradients */}
        <div
          className={`absolute top-0 right-0 w-3/4 h-3/4 bg-linear-to-b ${
            isDark
              ? "from-indigo-900/40 to-transparent"
              : "from-indigo-100/60 to-transparent"
          } -z-10 rounded-bl-[200px] transition-colors duration-500`}
        />
        <div className="absolute top-40 left-10 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px] -z-10 animate-pulse" />

        <div className="container mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-500 text-sm font-semibold animate-fade-in-up">
            <Globe2 size={14} />
            <span>United Nations SDGs Aligned Platform</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
            Global Synergy for a <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500">
              Sustainable Future
            </span>
          </h1>

          <p
            className={`text-lg md:text-xl ${theme.textMuted} max-w-3xl mx-auto mb-10 leading-relaxed`}
          >
            Bridging the gap between <strong>Technology</strong> and{" "}
            <strong>Education</strong> to empower the next generation. We
            combine <strong>Adaptive AI</strong> with{" "}
            <strong>Blockchain Transparency</strong> to build an inclusive,
            personalized, and borderless learning ecosystem for a better
            tomorrow.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setQuizOpen(true)}
              className="px-8 py-4 bg-emerald-600 text-white rounded-full font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2"
            >
              Discover Your Learning Style
              <ChevronRight size={20} />
            </button>
            <button
              className={`px-8 py-4 ${
                isDark
                  ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                  : "bg-white border-slate-200 hover:bg-slate-50"
              } border text-slate-500 dark:text-slate-300 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2`}
            >
              <Play size={20} className="fill-current" />
              Our Vision
            </button>
          </div>
        </div>

        {/* Trusted By Strip */}
        <div className="mt-20 pt-10 border-t border-indigo-500/10 max-w-5xl mx-auto text-center opacity-70">
          <p
            className={`text-sm uppercase tracking-widest font-bold mb-6 ${theme.textMuted}`}
          >
            Collaborating for a Better World
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-xl font-bold flex gap-2 items-center">
              <Globe2 size={24} /> UNESCO Partner
            </div>
            <div className="text-xl font-bold flex gap-2 items-center">
              <Leaf size={24} /> Green Schools
            </div>
            <div className="text-xl font-bold flex gap-2 items-center">
              <ShieldCheck size={24} /> SafeChain
            </div>
            <div className="text-xl font-bold flex gap-2 items-center">
              <Users size={24} /> Global Educators
            </div>
          </div>
        </div>
      </header>

      {/* --- IMPACT STATS --- */}
      <section
        className={`py-12 border-y ${
          isDark
            ? "border-slate-800 bg-slate-900/50"
            : "border-indigo-50 bg-indigo-50/50"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-indigo-500/10">
            {[
              {
                num: "100+",
                label: "Countries Connected",
                icon: <Globe2 size={20} className="text-indigo-500" />,
              },
              {
                num: "SDG 4",
                label: "Quality Education",
                icon: <Brain size={20} className="text-pink-500" />,
              },
              {
                num: "Zero",
                label: "Carbon Footprint (Digital)",
                icon: <Leaf size={20} className="text-emerald-500" />,
              },
              {
                num: "10k+",
                label: "Secure Credentials",
                icon: <ShieldCheck size={20} className="text-rose-500" />,
              },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-2 px-4">
                <div className="flex items-center gap-2 opacity-80">
                  {stat.icon}
                </div>
                <div
                  className={`text-3xl md:text-4xl font-extrabold ${theme.text}`}
                >
                  {stat.num}
                </div>
                <div
                  className={`text-sm font-medium uppercase tracking-wider ${theme.textMuted}`}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Games/>

      {/* --- NEW SECTION: TECHNOLOGY DEEP DIVE --- */}
      <section
        id="technology"
        className={`py-24 ${
          isDark ? "bg-slate-900" : "bg-slate-50"
        } relative overflow-hidden`}
      >
        {/* Background deco */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500 rounded-full blur-[100px]"></div>
          <div className="absolute top-1/2 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-indigo-500 font-bold tracking-widest text-sm uppercase mb-2">
              Dual-Engine Power
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold">
              The Tech Behind the Transformation
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* AI CARD */}
            <div
              className={`p-8 md:p-10 rounded-[2.5rem] border ${
                isDark
                  ? "bg-slate-800/50 border-slate-700"
                  : "bg-white border-slate-200"
              } shadow-2xl hover:shadow-indigo-500/10 transition-shadow group relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Brain size={120} />
              </div>
              <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white mb-8 shadow-lg shadow-indigo-600/30">
                <Cpu size={32} />
              </div>
              <h4 className="text-2xl md:text-3xl font-bold mb-4">
                Hyper-Personalized AI
              </h4>
              <p className={`${theme.textMuted} text-lg mb-8 leading-relaxed`}>
                Unlike standard algorithms, our{" "}
                <strong>Advanced AI Model</strong> analyzes cognitive processing
                speed, retention rates, and emotional states in real-time. It
                doesn't just suggest content; it <em>generates</em> a unique
                curriculum for every single student.
              </p>
              <ul className="space-y-4">
                {[
                  "Real-time Difficulty Adjustment (Flow State)",
                  "Multimodal Learning (Visual/Audio/Kinesthetic)",
                  "Emotional Wellbeing Detection",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xs">
                      <Zap size={14} fill="currentColor" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* BLOCKCHAIN CARD */}
            <div
              className={`p-8 md:p-10 rounded-[2.5rem] border ${
                isDark
                  ? "bg-slate-800/50 border-slate-700"
                  : "bg-white border-slate-200"
              } shadow-2xl hover:shadow-emerald-500/10 transition-shadow group relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck size={120} />
              </div>
              <div className="w-16 h-16 rounded-2xl bg-emerald-600 flex items-center justify-center text-white mb-8 shadow-lg shadow-emerald-600/30">
                <Network size={32} />
              </div>
              <h4 className="text-2xl md:text-3xl font-bold mb-4">
                Immutable Blockchain Ledger
              </h4>
              <p className={`${theme.textMuted} text-lg mb-8 leading-relaxed`}>
                We secure every milestone, grade, and certificate on a
                decentralized ledger. This ensures{" "}
                <strong>Total Data Integrity</strong> and gives students
                lifelong ownership of their academic identity, free from
                manipulation or loss.
              </p>
              <ul className="space-y-4">
                {[
                  "Tamper-Proof Academic Records",
                  "Decentralized Credential Verification",
                  "Student-Owned Data Sovereignty",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-xs">
                      <Lock size={14} fill="currentColor" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section
        id="how-it-works"
        className={`py-24 container mx-auto px-4 md:px-8 relative`}
      >
        <div className="text-center mb-20">
          <h2 className="text-indigo-500 font-bold tracking-widest text-sm uppercase mb-2">
            The Journey
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold">
            Empowering Every Learner
          </h3>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative z-10">
          {/* Connecting Line (Desktop) */}
          <div
            className={`hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 border-t-2 border-dashed ${
              isDark ? "border-slate-800" : "border-slate-200"
            } -z-10`}
          ></div>

          {[
            {
              icon: <Search size={24} />,
              step: "01",
              title: "Diagnostic",
              desc: "AI identifies learning styles & gaps inclusively.",
            },
            {
              icon: <Brain size={24} />,
              step: "02",
              title: "Adaptation",
              desc: "Content evolves to match cognitive pace & needs.",
            },
            {
              icon: <Globe2 size={24} />,
              step: "03",
              title: "Collaboration",
              desc: "Students join global missions to solve real problems.",
            },
            {
              icon: <CheckCircle2 size={24} />,
              step: "04",
              title: "Verification",
              desc: "Achievements are minted on Blockchain forever.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center group"
            >
              <div
                className={`w-24 h-24 rounded-full ${
                  isDark
                    ? "bg-slate-900 border-slate-700"
                    : "bg-white border-slate-100"
                } border-4 flex items-center justify-center mb-6 shadow-xl relative z-10 group-hover:scale-110 transition-transform duration-300`}
              >
                <div
                  className={`w-16 h-16 rounded-full ${theme.accentBg} ${theme.accent} flex items-center justify-center`}
                >
                  {item.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-indigo-600 rounded-full text-white flex items-center justify-center font-bold text-sm border-2 border-white dark:border-slate-900">
                  {item.step}
                </div>
              </div>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className={`text-sm ${theme.textMuted} px-4`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- DASHBOARD EXPLORATION --- */}
      <section
        id="ecosystem"
        className={`py-20 ${isDark ? "bg-slate-900/50" : "bg-white"}`}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3 space-y-8">
              <h2 className="text-3xl font-bold">An Ecosystem of Synergy</h2>
              <p className={theme.textMuted}>
                Experience how AIdeaLearn connects the entire educational triad
                through intuitive, role-specific interfaces, fostering a
                supportive global community.
              </p>

              <div className="flex flex-col gap-3">
                {[
                  {
                    id: "student",
                    label: "For Learners",
                    icon: <Gamepad2 size={18} />,
                    desc: "Gamified & Collaborative",
                  },
                  {
                    id: "parent",
                    label: "For Guardians",
                    icon: <HeartPulse size={18} />,
                    desc: "Insight & Wellbeing",
                  },
                  {
                    id: "teacher",
                    label: "For Mentors",
                    icon: <BarChart3 size={18} />,
                    desc: "Analytics & Global Reach",
                  },
                ].map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setActiveTab(role.id)}
                    className={`text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 ${
                      activeTab === role.id
                        ? "border-indigo-500 bg-indigo-500/5 ring-2 ring-indigo-500/20"
                        : `border-transparent hover:bg-slate-100 dark:hover:bg-slate-800`
                    }`}
                  >
                    <div
                      className={`p-3 rounded-full ${
                        activeTab === role.id
                          ? "bg-indigo-500 text-white"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-500"
                      }`}
                    >
                      {role.icon}
                    </div>
                    <div>
                      <div
                        className={`font-bold ${
                          activeTab === role.id ? "text-indigo-500" : theme.text
                        }`}
                      >
                        {role.label}
                      </div>
                      <div className="text-xs opacity-60">{role.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="md:w-2/3 w-full h-[450px] relative perspective-1000">
              {renderDashboardPreview()}
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION: TESTIMONIALS --- */}
      <section
        id="impact"
        className={`py-20 ${isDark ? "bg-slate-900/30" : "bg-indigo-50/50"}`}
      >
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-bold text-center mb-16">
            Voices of Change
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria S.",
                role: "Parent (Brazil)",
                quote:
                  "I finally understand my son's learning strengths. The Global Missions allow him to solve real problems with kids from Asia.",
              },
              {
                name: "Mr. Tanaka",
                role: "Educator (Japan)",
                quote:
                  "AIdeaLearn bridges the gap. My students are not just learning Math; they are learning empathy and global teamwork.",
              },
              {
                name: "Elena K.",
                role: "Student (Age 12)",
                quote:
                  "Learning feels like an adventure. I love that my certificates are mine forever on the blockchain!",
              },
            ].map((story, i) => (
              <div
                key={i}
                className={`p-8 rounded-2xl ${theme.cardBg} border shadow-lg relative`}
              >
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className={`italic mb-6 ${theme.textMuted}`}>
                  "{story.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full bg-linear-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold`}
                  >
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{story.name}</div>
                    <div className="text-xs opacity-60">{story.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION: FAQ --- */}
      <section className="py-20 container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12">
          Common Questions
        </h2>
        <div className="grid gap-6">
          {[
            {
              q: "How does AIdeaLearn support sustainability?",
              a: "By digitizing learning resources and promoting 'Eco-Planet' missions, we reduce physical waste and educate students on SDGs actively.",
            },
            {
              q: "Is my child's data safe?",
              a: "Absolutely. We use Blockchain technology to ensure data integrity and ownership. Students own their records, not the institution.",
            },
            {
              q: "Can it work with slow internet?",
              a: "Yes! To bridge the digital divide, AIdeaLearn has an Offline Mode. Students can download quests and sync later.",
            },
          ].map((faq, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl border ${theme.cardBg} hover:border-indigo-500 transition-colors`}
            >
              <h4 className="font-bold text-lg mb-2 flex items-center gap-3">
                <HelpCircle size={20} className="text-indigo-500" /> {faq.q}
              </h4>
              <p className={`${theme.textMuted} ml-8`}>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 container mx-auto px-4 md:px-8">
        <div className="bg-linear-to-r from-emerald-600 to-teal-600 rounded-[3rem] p-10 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-600/40">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-cyan-500/30 rounded-full blur-3xl"></div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Be Part of the Future.
            </h2>
            <p className="text-emerald-100 text-lg">
              Join the global movement towards personalized, secure, and
              sustainable education.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => setLoginOpen(true)}
                className="px-10 py-4 bg-white text-emerald-600 rounded-full font-bold text-lg hover:bg-emerald-50 transition-colors shadow-lg"
              >
                Join the Global Movement
              </button>
              <button className="px-10 py-4 bg-transparent border-2 border-emerald-300 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
                Partner with Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- ASSESSMENT MODAL (QUIZ) --- */}
      {quizOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setQuizOpen(false)}
          ></div>

          {/* Modal Content */}
          <div
            className={`relative z-10 w-full max-w-lg rounded-3xl ${
              isDark ? "bg-slate-900 border border-slate-700" : "bg-white"
            } shadow-2xl overflow-hidden flex flex-col max-h-[90vh]`}
          >
            {/* Header */}
            <div className="p-6 bg-linear-to-r from-emerald-600 to-teal-600 text-white flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <Sparkles size={20} /> AI Discovery
                </h3>
                <p className="text-emerald-100 text-sm mt-1">
                  Let's find your unique learning superpower.
                </p>
              </div>
              <button
                onClick={resetQuiz}
                className="text-white/70 hover:text-white"
              >
                <X />
              </button>
            </div>

            {/* Body */}
            <div className="p-8 flex-1 overflow-y-auto">
              {!quizResult && !isAnalyzing ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="mb-6 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
                    <span>
                      Question {quizStep + 1} of {questions.length}
                    </span>
                    <span>
                      {Math.round(((quizStep + 1) / questions.length) * 100)}%
                    </span>
                  </div>

                  <h4 className={`text-xl font-bold mb-6 ${theme.text}`}>
                    {questions[quizStep].q}
                  </h4>

                  <div className="space-y-3">
                    {questions[quizStep].options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuizAnswer(idx)}
                        className={`w-full text-left p-4 rounded-xl border ${
                          isDark
                            ? "border-slate-700 hover:bg-slate-800"
                            : "border-slate-200 hover:bg-slate-50"
                        } transition-all hover:border-emerald-500 flex items-center gap-3 group`}
                      >
                        <div
                          className={`w-6 h-6 rounded-full border-2 border-slate-300 group-hover:border-emerald-500 flex items-center justify-center`}
                        ></div>
                        <span className={theme.text}>{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : isAnalyzing ? (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <h4 className={`text-lg font-bold ${theme.text}`}>
                    Analyzing Patterns...
                  </h4>
                  <p className={theme.textMuted}>
                    Connecting to Our Advanced AI Model...
                  </p>
                </div>
              ) : (
                <div className="text-center animate-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className={`text-2xl font-bold ${theme.text} mb-2`}>
                    You are a {quizResult}!
                  </h3>
                  <p className={`${theme.textMuted} mb-6`}>
                    Your brain thrives on{" "}
                    {quizResult === "Visual Learner"
                      ? "images and spatial understanding"
                      : quizResult === "Auditory Learner"
                      ? "listening and discussion"
                      : "movement and experimentation"}
                    . AIdeaLearn has customized your trial path.
                  </p>
                  <button
                    onClick={() => {
                      setQuizOpen(false);
                      setLoginOpen(true);
                    }}
                    className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold shadow-lg hover:bg-emerald-700 transition-colors"
                  >
                    Enter Your Personalized Dashboard
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- FOOTER --- */}
      <footer
        className={`border-t ${
          isDark
            ? "border-slate-800 bg-slate-950"
            : "border-slate-200 bg-slate-50"
        } py-12`}
      >
        <div className="container mx-auto px-4 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                Ai
              </div>
              <span className={`text-xl font-bold ${theme.text}`}>
                AIdeaLearn
              </span>
            </div>
            <div className={`flex gap-8 text-sm ${theme.textMuted}`}>
              <a href="#" className="hover:text-indigo-500">
                Vision
              </a>
              <a href="#" className="hover:text-indigo-500">
                Research
              </a>
              <a href="#" className="hover:text-indigo-500">
                Privacy & Blockchain
              </a>
            </div>

            {/* Newsletter Input */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-2 py-1 w-full md:w-auto">
              <div className="p-2 text-slate-400">
                <Mail size={16} />
              </div>
              <input
                type="email"
                placeholder="Updates..."
                className="bg-transparent border-none focus:outline-none text-sm px-2 w-32 md:w-40 dark:text-white"
              />
              <button className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white hover:bg-indigo-700">
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
          <div
            className={`text-xs ${theme.textMuted} text-center md:text-right mt-8 md:mt-2`}
          >
            © 2025 AIdeaLearn. Empowering the Future.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AIdeaLearnLanding;
