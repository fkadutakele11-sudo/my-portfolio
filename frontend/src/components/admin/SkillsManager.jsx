import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import api from "../../services/api";

export default function SkillsManager({ onUpdate }) {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState({ skill_name: "", category: "", proficiency: 80 });
  const [editingId, setEditingId] = useState(null);

  const loadSkills = async () => {
    const res = await api.get("/skills");
    setSkills(res.data || []);
    if (onUpdate) onUpdate();
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/skills/${editingId}`, form);
    } else {
      await api.post("/skills", form);
    }
    setForm({ skill_name: "", category: "", proficiency: 80 });
    setEditingId(null);
    loadSkills();
  };

  const handleEdit = (skill) => {
    setEditingId(skill.id);
    setForm({
      skill_name: skill.skill_name,
      category: skill.category,
      proficiency: skill.proficiency,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this skill?")) return;
    await api.delete(`/skills/${id}`);
    loadSkills();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Manage Skills</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <input
          type="text"
          placeholder="Skill (e.g. React.js)"
          required
          value={form.skill_name}
          onChange={(e) => setForm({ ...form, skill_name: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="text"
          placeholder="Category (e.g. Frontend)"
          required
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="number"
          min="0"
          max="100"
          placeholder="Proficiency %"
          required
          value={form.proficiency}
          onChange={(e) => setForm({ ...form, proficiency: Number(e.target.value) })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-1 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
          >
            <Plus className="w-4 h-4" />
            {editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ skill_name: "", category: "", proficiency: 80 });
              }}
              className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="flex items-center justify-between p-4 rounded-xl bg-slate-950/70 border border-slate-800"
          >
            <div>
              <span className="font-semibold text-white">{skill.skill_name}</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400">
                {skill.category}
              </span>
              <span className="ml-3 text-sm text-slate-400">{skill.proficiency}%</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(skill)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(skill.id)}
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