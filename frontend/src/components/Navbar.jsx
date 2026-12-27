import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Home,
  User,
  Cpu,
  GraduationCap,
  FolderGit2,
  Briefcase,
  Award,
  Mail,
  Shield,
  Code2,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light-theme");
    } else {
      root.classList.remove("light-theme");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "About", path: "/about", icon: User },
    { name: "Skills", path: "/skills", icon: Cpu },
    { name: "Education", path: "/education", icon: GraduationCap },
    { name: "Projects", path: "/projects", icon: FolderGit2 },
    { name: "Services", path: "/services", icon: Briefcase },
    { name: "Certificates", path: "/certificates", icon: Award },
    { name: "Contact", path: "/contact", icon: Mail },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-base font-semibold transition-all duration-200 ${
      isActive
        ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
        : "text-slate-200 hover:bg-slate-900 hover:text-cyan-400 border border-transparent"
    }`;

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-16 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
        <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl">
          <Code2 className="w-7 h-7 text-cyan-400" />
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Portfolio
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="text-slate-200 hover:text-cyan-400 p-2 rounded-lg bg-slate-900 border border-slate-800"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-cyan-400" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-slate-200 hover:text-white p-2 rounded-lg bg-slate-900 border border-slate-800"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="md:hidden fixed inset-0 bg-black/60 z-40"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 flex-shrink-0 bg-slate-950 border-r border-slate-800 flex flex-col justify-between p-5 transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div>
          {/* Logo */}
          <div className="flex items-center justify-between mb-8 px-2">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 text-white font-bold text-2xl"
            >
              <Code2 className="w-8 h-8 text-cyan-400" />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Portfolio
              </span>
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="md:hidden text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* All Navigation Links */}
          <nav className="space-y-1.5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={linkClass}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span>{link.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Controls: Theme Toggle + Admin */}
        <div className="pt-4 border-t border-slate-800 space-y-2.5">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold border border-slate-800 transition"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-cyan-400" />
                <span>Dark Mode</span>
              </>
            )}
          </button>

          <Link
            to="/admin/login"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-base font-semibold border border-slate-700 transition"
          >
            <Shield className="w-5 h-5 text-cyan-400" />
            <span>Admin</span>
          </Link>
        </div>
      </aside>
    </>
  );
}