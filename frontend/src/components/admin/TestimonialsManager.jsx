import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Star } from "lucide-react";
import api from "../../services/api";

export default function TestimonialsManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    author_name: "",
    role_or_company: "",
    rating: 5,
    quote: "",
  });
  const [editingId, setEditingId] = useState(null);

  const loadTestimonials = async () => {
    const res = await api.get("/testimonials");
    setItems(res.data || []);
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/testimonials/${editingId}`, form);
    } else {
      await api.post("/testimonials", form);
    }
    setForm({ author_name: "", role_or_company: "", rating: 5, quote: "" });
    setEditingId(null);
    loadTestimonials();
  };

  const handleEdit = (t) => {
    setEditingId(t.id);
    setForm({
      author_name: t.author_name || "",
      role_or_company: t.role_or_company || "",
      rating: t.rating || 5,
      quote: t.quote || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this testimonial?")) return;
    await api.delete(`/testimonials/${id}`);
    loadTestimonials();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Manage Testimonials</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <input
          type="text"
          placeholder="Person Name * (e.g. Abebe Kebede)"
          required
          value={form.author_name}
          onChange={(e) => setForm({ ...form, author_name: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <input
          type="text"
          placeholder="Role / Title (e.g. Client / CS Student)"
          value={form.role_or_company}
          onChange={(e) => setForm({ ...form, role_or_company: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        />
        <select
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm"
        >
          <option value={5}>5 Stars ★★★★★</option>
          <option value={4}>4 Stars ★★★★</option>
          <option value={3}>3 Stars ★★★</option>
        </select>
        <textarea
          rows="3"
          required
          placeholder="What did they say about your work? *"
          value={form.quote}
          onChange={(e) => setForm({ ...form, quote: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-sm sm:col-span-3"
        ></textarea>
        <div className="sm:col-span-3 flex gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
          >
            <Plus className="w-4 h-4" />
            {editingId ? "Update Testimonial" : "Add Testimonial"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ author_name: "", role_or_company: "", rating: 5, quote: "" });
              }}
              className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        {items.map((t) => (
          <div
            key={t.id}
            className="flex items-start justify-between gap-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800"
          >
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-white">{t.author_name}</p>
                {t.role_or_company && (
                  <span className="text-xs text-cyan-400">({t.role_or_company})</span>
                )}
              </div>
              <div className="flex gap-0.5 my-1">
                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-400 italic">&ldquo;{t.quote}&rdquo;</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={() => handleEdit(t)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(t.id)}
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