import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download, Mail, User, Briefcase, Sparkles, GitBranch } from "lucide-react";
import api, { API_BASE_URL, getFileUrl } from "../services/api";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  const [profile, setProfile] = useState({});
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, projectsRes, servicesRes] = await Promise.all([
          api.get("/profile"),
          api.get("/projects"),
          api.get("/services"),
        ]);
        setProfile(profileRes.data || {});
        setProjects((projectsRes.data || []).slice(0, 3));
        setServices((servicesRes.data || []).slice(0, 3));
      } catch (err) {
        console.error("Failed to load home data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-24">
        <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium border border-cyan-500/20 mb-6">
              <Sparkles className="w-4 h-4" />
              Welcome to my Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {profile.full_name || "Portfolio Owner"}
              </span>
            </h1>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 mb-6">
              {profile.title || "Full-Stack Web Developer"}
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              {profile.bio || "Building modern, responsive, and scalable web applications."}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/25 transition"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold border border-slate-700 transition"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                Contact Me
              </Link>
              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold border border-slate-700 transition"
                >
                  <GitBranch className="w-4 h-4 text-cyan-400" />
                  GitHub
                </a>
              )}
              {profile.cv_file ? (
                <a
                  href={`${API_BASE_URL}/api/profile/download-cv`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-400 font-semibold border border-cyan-500/30 transition"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </a>
              ) : (
                <button
                  onClick={() => alert("CV has not been uploaded yet. Upload it from Admin Dashboard!")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold border border-slate-700 transition"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </button>
              )}
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-shrink-0">
            <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full p-1.5 bg-gradient-to-tr from-cyan-400 to-blue-600 shadow-2xl shadow-cyan-500/20">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 flex items-center justify-center">
                {profile.profile_image ? (
                  <img
                    src={getFileUrl(profile.profile_image)}
                    alt={profile.full_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-28 h-28 text-slate-600" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      {services.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
              <Briefcase className="w-7 h-7 text-cyan-400" />
              Services
            </h2>
            <Link to="/services" className="text-sm text-cyan-400 hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition"
              >
                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {projects.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Featured Projects</h2>
            <Link to="/projects" className="text-sm text-cyan-400 hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}