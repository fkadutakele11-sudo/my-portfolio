import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import api, { getFileUrl } from "../../services/api";

export default function ProjectsManager({ onUpdate }) {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    technologies: "",
    github_url: "",
    live_url: "",
  });
  const [image, setImage] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const loadProjects = async () => {
    const res = await api.get("/projects");
    setProjects(res.data || []);
    if (onUpdate) onUpdate();
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (image) formData.append("image", image);

    if (editingId) {
      await api.put(`/projects/${editingId}`, formData);
    } else {
      await api.post("/projects", formData);
    }

    setForm({ title: "", description: "", technologies: "", github_url: "", live_url: "" });
    setImage(null);
    setEditingId(null);
    e.target.reset();
    loadProjects();
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({
      title: p.title || "",
      description: p.description || "",
      technologies: p.technologies || "",
      github_url: p.github_url || "",
      live_url: p.live_url || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    await api.delete(`/projects/${id}`);
    loadProjects();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Manage Projects</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <input
          type="text"
          placeholder="Project Title *"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="text"
          placeholder="Technologies (e.g. React, Node.js, MySQL)"
          value={form.technologies}
          onChange={(e) => setForm({ ...form, technologies: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="url"
          placeholder="GitHub URL"
          value={form.github_url}
          onChange={(e) => setForm({ ...form, github_url: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="url"
          placeholder="Live Demo URL"
          value={form.live_url}
          onChange={(e) => setForm({ ...form, live_url: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <textarea
          rows="3"
          placeholder="Project Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm sm:col-span-2"
        ></textarea>
        <div className="sm:col-span-2">
          <label className="block text-xs text-slate-400 mb-1">Project Image (Optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="text-sm text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-slate-800 file:text-cyan-400"
          />
        </div>
        <div className="sm:col-span-2 flex gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
          >
            <Plus className="w-4 h-4" />
            {editingId ? "Update Project" : "Add Project"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ title: "", description: "", technologies: "", github_url: "", live_url: "" });
              }}
              className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {projects.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800"
          >
            <div className="flex items-center gap-4">
              {p.image && (
                <img
                  src={getFileUrl(p.image)}
                  alt={p.title}
                  className="w-16 h-12 rounded-lg object-cover border border-slate-800"
                />
              )}
              <div>
                <p className="font-semibold text-white">{p.title}</p>
                <p className="text-xs text-cyan-400">{p.technologies}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(p)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}