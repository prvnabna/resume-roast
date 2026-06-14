import {
  Bell,
  FileClock,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Upload,
  UserRound,
  X
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAnalysis } from "../contexts/AnalysisContext";
import { useAuth } from "../contexts/AuthContext";
import { Logo } from "./Logo";

const nav = [
  { to: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/app/upload", label: "Upload Resume", icon: Upload },
  { to: "/app/history", label: "Analysis History", icon: FileClock },
  { to: "/app/profile", label: "Profile", icon: UserRound },
  { to: "/app/settings", label: "Settings", icon: Settings }
];

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { analyses } = useAnalysis();
  const navigate = useNavigate();

  const avatar = user?.photoURL ? (
    <img src={user.photoURL} alt="" />
  ) : (
    <span>{user?.displayName?.slice(0, 1).toUpperCase() || "C"}</span>
  );

  return (
    <div className="app-frame">
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <Logo />
          <button className="icon-button mobile-only" onClick={() => setMobileOpen(false)} aria-label="Close sidebar">
            <X size={18} />
          </button>
        </div>
        <nav className="sidebar-nav" aria-label="Workspace">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-card">
          <strong>Interview lift</strong>
          <span>{analyses.length ? "Compare reports to prove momentum." : "Upload your first PDF to create a baseline."}</span>
          <button onClick={() => navigate("/app/upload")}>Analyze Resume</button>
        </div>
      </aside>

      <div className="workspace">
        <header className="workspace-header">
          <button className="icon-button mobile-only" onClick={() => setMobileOpen(true)} aria-label="Open sidebar">
            <Menu size={20} />
          </button>
          <div>
            <p className="eyebrow">Resume Intelligence</p>
            <h1>CVPilot Dashboard</h1>
          </div>
          <div className="header-actions">
            <div className="notification-wrap">
              <button
                className="icon-button"
                onClick={() => setNotificationsOpen((value) => !value)}
                aria-label="Notifications"
              >
                <Bell size={19} />
                <span className="dot" />
              </button>
              {notificationsOpen && (
                <div className="popover">
                  <strong>Notifications</strong>
                  <p>{analyses.length ? "Your latest report is ready to compare." : "No reports yet. Upload a resume to begin."}</p>
                </div>
              )}
            </div>
            <button className="profile-pill" onClick={() => navigate("/app/profile")}>
              <span className="avatar">{avatar}</span>
              <span>{user?.displayName}</span>
            </button>
            <button className="icon-button" onClick={() => void logout()} aria-label="Logout">
              <LogOut size={19} />
            </button>
          </div>
        </header>
        <main className="workspace-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
