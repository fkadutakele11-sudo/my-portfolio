import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Cpu,
  GraduationCap,
  FolderGit2,
  Briefcase,
  Award,
  Star,
  Mail,
  LogOut,
  KeyRound,
} from "lucide-react";
import api from "../services/api";
import ProfileManager from "../components/admin/ProfileManager";
import SkillsManager from "../components/admin/SkillsManager";
import EducationManager from "../components/admin/EducationManager";
import ProjectsManager from "../components/admin/ProjectsManager";
import ServicesManager from "../components/admin/ServicesManager";
import CertificatesManager from "../components/admin/CertificatesManager";
import TestimonialsManager from "../components/admin/TestimonialsManager";
import MessagesManager from "../components/admin/MessagesManager";
import PasswordManager from "../components/admin/PasswordManager";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("profile");
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    messages: 0,
    education: 0,
  });
  const navigate = useNavigate();

  const fetchStats = async () => {
    try {
      const [proj, sk, msg, edu] = await Promise.all([
        api.get("/projects"),
        api.get("/skills"),
        api.get("/messages"),
        api.get("/education"),
      ]);
      setStats({
        projects: proj.data.length,
        skills: sk.data.length,
        messages: msg.data.length,
        education: edu.data.length,
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (err) {
      console.error(err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("admin");
      navigate("/admin/login");
    }
  };

  const tabs = [
    { id: "profile", label: "Profile & CV", icon: User },
    { id: "skills", label: "Skills", icon: Cpu },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "services", label: "Services", icon: Briefcase },
    { id: "certificates", label: "Certificates", icon: Award },
    { id: "testimonials", label: "Testimonials", icon: Star },
    { id: "messages", label: "Messages", icon: Mail },
    { id: "security", label: "Security", icon: KeyRound },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-slate-400 text-sm">Manage all your portfolio content from one place.</p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-sm font-medium w-fit"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Total Projects</p>
          <p className="text-3xl font-bold text-cyan-400 mt-1">{stats.projects}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Total Skills</p>
          <p className="text-3xl font-bold text-cyan-400 mt-1">{stats.skills}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Total Messages</p>
          <p className="text-3xl font-bold text-cyan-400 mt-1">{stats.messages}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Education Records</p>
          <p className="text-3xl font-bold text-cyan-400 mt-1">{stats.education}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                active
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8">
        {activeTab === "profile" && <ProfileManager />}
        {activeTab === "skills" && <SkillsManager onUpdate={fetchStats} />}
        {activeTab === "education" && <EducationManager onUpdate={fetchStats} />}
        {activeTab === "projects" && <ProjectsManager onUpdate={fetchStats} />}
        {activeTab === "services" && <ServicesManager />}
        {activeTab === "certificates" && <CertificatesManager />}
        {activeTab === "testimonials" && <TestimonialsManager />}
        {activeTab === "messages" && <MessagesManager onUpdate={fetchStats} />}
        {activeTab === "security" && <PasswordManager />}
      </div>
    </div>
  );
}