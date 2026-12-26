import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import api from "../../services/api";

export default function ServicesManager() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [editingId, setEditingId] = useState(null);

  const loadServices = async () => {
    const res = await api.get("/services");
    setServices(res.data || []);
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/services/${editingId}`, form);
    } else {
      await api.post("/services", form);
    }
    setForm({ title: "", description: "" });
    setEditingId(null);
    loadServices();
  };

  const handleEdit = (s) => {
    setEditingId(s.id);
    setForm({ title: s.title, description: s.description || "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this service?")) return;
    await api.delete(`/services/${id}`);
    loadServices();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Manage Services</h2>

      <form onSubmit={handleSubmit} className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <input
          type="text"
          placeholder="Service Title *"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <textarea
          rows="2"
          placeholder="Service Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        ></textarea>
        <div className="flex gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
          >
            <Plus className="w-4 h-4" />
            {editingId ? "Update Service" : "Add Service"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ title: "", description: "" });
              }}
              className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        {services.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between p-4 rounded-xl bg-slate-950/70 border border-slate-800"
          >
            <div>
              <p className="font-semibold text-white">{s.title}</p>
              <p className="text-sm text-slate-400">{s.description}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(s)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(s.id)}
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