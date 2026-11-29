import PondDashboard from "./components/PondDashboard";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./App.css";

import Attendance from "./pages/Attendance";
import Marks from "./pages/Marks";
import Timetable from "./pages/Timetable";
import AIAssistant from "./pages/AIAssistant";
import Subjects from "./pages/Subjects";
import GPA from "./pages/GPA";

/* Layout used for normal academic pages */
function StudentLayout(){
  return (
    <div className="app-shell">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="brand">EduAI ✦</h2>

        <p className="menu-label">WORKSPACE</p>

        <nav className="nav-menu">
          <NavLink to="/" end className="nav-link">
            ▦ Dashboard
          </NavLink>

          <NavLink to="/attendance" className="nav-link">
            ◷ Attendance
          </NavLink>

          <NavLink to="/marks" className="nav-link">
            ▤ Marks &amp; Results
          </NavLink>

          <NavLink to="/timetable" className="nav-link">
            ▦ Timetable
          </NavLink>

          <NavLink to="/subjects" className="nav-link">
            ◈ Subjects
          </NavLink>

          <NavLink to="/gpa" className="nav-link">
            ◇ GPA &amp; Performance
          </NavLink>

          <NavLink to="/assistant" className="nav-link">
            ✧ AI Assistant
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <strong>Student Demo</strong>
          <p>Student account</p>
        </div>
      </aside>

      {/* PAGE CONTENT */}
      <main className="main-content">
        <Routes>
          <Route path="/attendance" element={<Attendance />} />

          <Route path="/marks" element={<Marks />} />

          <Route path="/timetable" element={<Timetable />} />

          <Route path="/subjects" element={<Subjects />} />

          <Route path="/gpa" element={<GPA />} />

          <Route path="/assistant" element={<AIAssistant />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Full-screen interactive pond */}
        <Route path="/" element={<PondDashboard />} />

        {/* Normal student pages */}
        <Route path="/*" element={<StudentLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;