import { Routes, Route } from "react-router-dom";
import AIdeaLearnLanding from "./components/AIdeaLearnLanding";
import ParentDashboard from "./pages/ParentDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import LiteracyAdventure from "./components/games/literacy-advanture";
import StemChallenge from "./components/games/stem-chalange";
import EmotionalIntelligence from "./components/games/emotional-intelegents";

export default function App() {
  return (
    <Routes>
      {/* Landing Page (Homepage) */}
      <Route path="/" element={<AIdeaLearnLanding />} />

      {/* Dashboard Pages */}
      <Route path="/dashboard/parent" element={<ParentDashboard />} />
      <Route path="/dashboard/student" element={<StudentDashboard />} />
      <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
      <Route path="/games/literacy-adventure" element={<LiteracyAdventure />} />
      <Route path="/games/stem-challenge" element={<StemChallenge />} />
      <Route path="/games/emotional-intelligence" element={<EmotionalIntelligence />} />
    </Routes>
  );
}
