import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import api from "../../services/api";

export default function EducationManager({ onUpdate }) {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    institution: "",
    department: "",
    qualification: "",
    start_year: "",
    end_year: "",
  });
  const [editingId, setEditingId] = useState(null);

  const loadEducation = async () => {
    const res = await api.get("/education");
    setRecords(res.data || []);
    if (onUpdate) onUpdate();
  };

  useEffect(() => {
    loadEducation();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/education/${editingId}`, form);
    } else {
      await api.post("/education", form);
    }
    setForm({ institution: "", department: "", qualification: "", start_year: "", end_year: "" });
    setEditingId(null);
    loadEducation();
  };

  const handleEdit = (edu) => {
    setEditingId(edu.id);
    setForm({
      institution: edu.institution,
      department: edu.department,
      qualification: edu.qualification,
      start_year: edu.start_year || "",
      end_year: edu.end_year || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this education record?")) return;
    await api.delete(`/education/${id}`);
    loadEducation();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Manage Education</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <input
          type="text"
          placeholder="Institution (e.g. Debre Tabor University)"
          required
          value={form.institution}
          onChange={(e) => setForm({ ...form, institution: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="text"
          placeholder="Department (e.g. Computer Science)"
          required
          value={form.department}
          onChange={(e) => setForm({ ...form, department: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="text"
          placeholder="Qualification (e.g. BSc Degree)"
          required
          value={form.qualification}
          onChange={(e) => setForm({ ...form, qualification: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm sm:col-span-2"
        />
        <input
          type="number"
          placeholder="Start Year (e.g. 2024)"
          value={form.start_year}
          onChange={(e) => setForm({ ...form, start_year: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="number"
          placeholder="End Year (e.g. 2027)"
          value={form.end_year}
          onChange={(e) => setForm({ ...form, end_year: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <div className="sm:col-span-2 flex gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
          >
            <Plus className="w-4 h-4" />
            {editingId ? "Update Education" : "Add Education"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ institution: "", department: "", qualification: "", start_year: "", end_year: "" });
              }}
              className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        {records.map((edu) => (
          <div
            key={edu.id}
            className="flex items-center justify-between p-4 rounded-xl bg-slate-950/70 border border-slate-800"
          >
            <div>
              <p className="font-semibold text-white">{edu.institution}</p>
              <p className="text-sm text-cyan-400">{edu.department} — {edu.qualification}</p>
              <p className="text-xs text-slate-500">{edu.start_year} - {edu.end_year || "Present"}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(edu)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(edu.id)}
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