import { Link } from "react-router-dom";
import { GitBranch, ExternalLink, FolderGit2, ArrowRight } from "lucide-react";
import { getFileUrl } from "../services/api";

export default function ProjectCard({ project }) {
  const techList = project.technologies
    ? project.technologies.split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  return (
    <div className="group bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 flex flex-col shadow-lg">
      {/* Project Image */}
      <Link to={`/projects/${project.id}`} className="h-48 bg-slate-800 overflow-hidden relative block">
        {project.image ? (
          <img
            src={getFileUrl(project.image)}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
            <FolderGit2 className="w-14 h-14 text-cyan-400/60" />
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <Link to={`/projects/${project.id}`}>
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition">
            {project.title}
          </h3>
        </Link>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
          {project.description}
        </p>

        {/* Technologies */}
        {techList.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {techList.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 text-xs font-medium rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800">
          <div className="flex items-center gap-4">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-cyan-400 transition"
              >
                <GitBranch className="w-4 h-4" />
                GitHub
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-cyan-400 transition"
              >
                <ExternalLink className="w-4 h-4" />
                Demo
              </a>
            )}
          </div>

          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-cyan-400 hover:text-cyan-300"
          >
            Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}