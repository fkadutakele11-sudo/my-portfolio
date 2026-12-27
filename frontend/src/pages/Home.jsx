import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Download,
  Mail,
  User,
  Briefcase,
  Sparkles,
  GitBranch,
  Cpu,
  Award,
  ExternalLink,
  FolderGit2,
  Star,
} from "lucide-react";
import api, { API_BASE_URL, getFileUrl } from "../services/api";
import ProjectCard from "../components/ProjectCard";

const ROLES = [
  "Full-Stack Web Developer",
  "AI & Data Science Certified",
  "Android Developer Fundamentals & Programming Fundamentals Certified",
  "Research & Data Specialist",
];

export default function Home() {
  const [profile, setProfile] = useState({});
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [skills, setSkills] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const speed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText.length < currentRole.length) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, projectsRes, servicesRes, skillsRes, certsRes, testRes] =
          await Promise.all([
            api.get("/profile").catch(() => ({ data: {} })),
            api.get("/projects").catch(() => ({ data: [] })),
            api.get("/services").catch(() => ({ data: [] })),
            api.get("/skills").catch(() => ({ data: [] })),
            api.get("/certificates").catch(() => ({ data: [] })),
            api.get("/testimonials").catch(() => ({ data: [] })),
          ]);

        setProfile(profileRes.data || {});
        setProjects(projectsRes.data || []);
        setServices(servicesRes.data || []);
        setSkills(skillsRes.data || []);
        setCertificates(certsRes.data || []);
        setTestimonials(testRes.data || []);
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

  const imageSrc = profile.profile_image
    ? getFileUrl(profile.profile_image)
    : "/images/profile.jpg";

  const cvHref = profile.cv_file
    ? `${API_BASE_URL}/api/profile/download-cv`
    : "/images/cv.pdf";

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium border border-cyan-500/20 mb-5">
              <Sparkles className="w-4 h-4" />
              Welcome to my Portfolio
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-3">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {profile.full_name || "Fekadu Takele"}
              </span>
            </h1>

            <div className="min-h-[3.5rem] mb-4 flex items-center justify-center lg:justify-start">
              <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 leading-snug">
                {typedText}
                <span className="inline-block w-0.5 h-6 bg-cyan-400 ml-1 animate-pulse align-middle"></span>
              </h2>
            </div>

            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              {profile.bio || "Building modern, responsive, and scalable web applications."}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3.5">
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
              <a
                href={cvHref}
                download="Fekadu_Takele_CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-400 font-semibold border border-cyan-500/30 transition"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </div>
          </div>

          <div className="flex-shrink-0">
            <div className="w-52 h-52 sm:w-68 sm:h-68 lg:w-72 lg:h-72 rounded-full p-1.5 bg-gradient-to-tr from-cyan-400 to-blue-600 shadow-2xl shadow-cyan-500/20">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={imageSrc}
                    alt={profile.full_name || "Profile"}
                    onError={() => setImgError(true)}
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

      {/* Quick Stats */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 text-center shadow-lg">
            <p className="text-3xl font-extrabold text-cyan-400">{projects.length}+</p>
            <p className="text-sm text-slate-400 mt-1">Completed Projects</p>
          </div>
          <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 text-center shadow-lg">
            <p className="text-3xl font-extrabold text-cyan-400">{skills.length}+</p>
            <p className="text-sm text-slate-400 mt-1">Technical Skills</p>
          </div>
          <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 text-center shadow-lg">
            <p className="text-3xl font-extrabold text-cyan-400">{certificates.length}</p>
            <p className="text-sm text-slate-400 mt-1">Verified Certificates</p>
          </div>
          <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 text-center shadow-lg">
            <p className="text-3xl font-extrabold text-cyan-400">{services.length}</p>
            <p className="text-sm text-slate-400 mt-1">Services Offered</p>
          </div>
        </div>
      </section>

      {/* Top Skills Preview */}
      {skills.length > 0 && (
        <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
              <Cpu className="w-7 h-7 text-cyan-400" />
              Core Skills
            </h2>
            <Link to="/skills" className="text-sm font-medium text-cyan-400 hover:underline">
              View All Skills →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.slice(0, 6).map((skill) => (
              <div
                key={skill.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 hover:border-cyan-500/40 transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-white text-sm sm:text-base">{skill.skill_name}</h3>
                  <span className="text-xs font-bold text-cyan-400">{skill.proficiency}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full"
                    style={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Services */}
      {services.length > 0 && (
        <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
              <Briefcase className="w-7 h-7 text-cyan-400" />
              Services
            </h2>
            <Link to="/services" className="text-sm font-medium text-cyan-400 hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.slice(0, 3).map((service) => (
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
        <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
              <FolderGit2 className="w-7 h-7 text-cyan-400" />
              Featured Projects
            </h2>
            <Link to="/projects" className="text-sm font-medium text-cyan-400 hover:underline">
              View All Projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      {/* Verified Certificates Preview */}
      {certificates.length > 0 && (
        <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
              <Award className="w-7 h-7 text-cyan-400" />
              Verified Certificates
            </h2>
            <Link to="/certificates" className="text-sm font-medium text-cyan-400 hover:underline">
              View All Certificates →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.slice(0, 4).map((cert) => (
              <div
                key={cert.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition flex items-start justify-between gap-4"
              >
                <div>
                  <h3 className="text-lg font-bold text-white">{cert.title}</h3>
                  <p className="text-sm text-cyan-400 mt-0.5">{cert.issuer}</p>
                  {cert.issue_date && (
                    <p className="text-xs text-slate-500 mt-1">{cert.issue_date}</p>
                  )}
                </div>
                {cert.credential_url && (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-cyan-400 flex-shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Verify
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 flex items-center gap-2.5">
            <Star className="w-7 h-7 text-amber-400" />
            Testimonials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm italic leading-relaxed mb-4">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-800">
                  <p className="font-bold text-white text-sm">{t.author_name}</p>
                  {t.role_or_company && (
                    <p className="text-xs text-cyan-400">{t.role_or_company}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}