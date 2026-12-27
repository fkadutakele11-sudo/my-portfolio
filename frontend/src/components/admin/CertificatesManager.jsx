import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import api from "../../services/api";

export default function CertificatesManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    issuer: "",
    issue_date: "",
    credential_url: "",
    description: "",
  });
  const [editingId, setEditingId] = useState(null);

  const loadCertificates = async () => {
    const res = await api.get("/certificates");
    setItems(res.data || []);
  };

  useEffect(() => {
    loadCertificates();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/certificates/${editingId}`, form);
    } else {
      await api.post("/certificates", form);
    }
    setForm({ title: "", issuer: "", issue_date: "", credential_url: "", description: "" });
    setEditingId(null);
    loadCertificates();
  };

  const handleEdit = (c) => {
    setEditingId(c.id);
    setForm({
      title: c.title || "",
      issuer: c.issuer || "",
      issue_date: c.issue_date || "",
      credential_url: c.credential_url || "",
      description: c.description || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this certificate?")) return;
    await api.delete(`/certificates/${id}`);
    loadCertificates();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Manage Certificates &amp; Achievements</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <input
          type="text"
          placeholder="Certificate Title * (e.g. Full-Stack Web Development)"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="text"
          placeholder="Issuer * (e.g. Coursera / DTU / Udacity)"
          required
          value={form.issuer}
          onChange={(e) => setForm({ ...form, issuer: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="text"
          placeholder="Issue Date (e.g. Dec 2025)"
          value={form.issue_date}
          onChange={(e) => setForm({ ...form, issue_date: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="url"
          placeholder="Credential Link (Optional)"
          value={form.credential_url}
          onChange={(e) => setForm({ ...form, credential_url: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <textarea
          rows="2"
          placeholder="Short Description (Optional)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm sm:col-span-2"
        ></textarea>
        <div className="sm:col-span-2 flex gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
          >
            <Plus className="w-4 h-4" />
            {editingId ? "Update Certificate" : "Add Certificate"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ title: "", issuer: "", issue_date: "", credential_url: "", description: "" });
              }}
              className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        {items.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between p-4 rounded-xl bg-slate-950/70 border border-slate-800"
          >
            <div>
              <p className="font-semibold text-white">{c.title}</p>
              <p className="text-sm text-cyan-400">
                {c.issuer} {c.issue_date ? `• ${c.issue_date}` : ""}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(c)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(c.id)}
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