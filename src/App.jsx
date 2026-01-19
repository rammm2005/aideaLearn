import { Routes, Route } from "react-router-dom";
import AIdeaLearnLanding from "./components/AIdeaLearnLanding";
import ParentDashboard from "./pages/ParentDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";

export default function App() {
  return (
    <Routes>
      {/* Landing Page (Homepage) */}
      <Route path="/" element={<AIdeaLearnLanding />} />

      {/* Dashboard Pages */}
      <Route path="/dashboard/parent" element={<ParentDashboard />} />
      <Route path="/dashboard/student" element={<StudentDashboard />} />
      <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
    </Routes>
  );
}
