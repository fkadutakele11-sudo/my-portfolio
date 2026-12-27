import { useEffect, useState, useMemo } from "react";
import { FolderGit2, Search, X } from "lucide-react";
import api from "../services/api";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTech, setSelectedTech] = useState("All");

  useEffect(() => {
    api
      .get("/projects")
      .then((res) => setProjects(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // ከፕሮጀክቶቹ ላይ ቴክኖሎጂዎችን በራሱ ያወጣል
  const techFilters = useMemo(() => {
    const techSet = new Set();
    projects.forEach((p) => {
      if (p.technologies) {
        p.technologies.split(",").forEach((t) => {
          const clean = t.trim();
          if (clean) techSet.add(clean);
        });
      }
    });
    return ["All", ...Array.from(techSet)];
  }, [projects]);

  // Search እና Technology Filter
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.technologies?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesTech =
        selectedTech === "All" ||
        (project.technologies &&
          project.technologies
            .split(",")
            .map((t) => t.trim().toLowerCase())
            .includes(selectedTech.toLowerCase()));

      return matchesSearch && matchesTech;
    });
  }, [projects, searchTerm, selectedTech]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <FolderGit2 className="w-8 h-8 text-cyan-400" />
          Projects
        </h1>
        <p className="text-slate-400">Software projects I have designed and built.</p>
      </div>

      {/* Search Bar */}
      {!loading && projects.length > 0 && (
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search projects by name or technology..."
              className="w-full pl-11 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Technology Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {techFilters.map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  selectedTech === tech
                    ? "bg-cyan-500 text-slate-950 font-semibold"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-cyan-500/40"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        <p className="text-slate-400">Loading projects...</p>
      ) : projects.length === 0 ? (
        <p className="text-slate-400">No projects added yet.</p>
      ) : filteredProjects.length === 0 ? (
        <div className="text-center py-14 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <p className="text-slate-400 mb-3">No matching projects found.</p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedTech("All");
            }}
            className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-sm font-semibold"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}