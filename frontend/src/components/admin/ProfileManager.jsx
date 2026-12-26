import { useEffect, useState } from "react";
import { Save, Upload } from "lucide-react";
import api, { getFileUrl } from "../../services/api";

export default function ProfileManager() {
  const [form, setForm] = useState({
    full_name: "",
    title: "",
    bio: "",
    email: "",
    phone: "",
    location: "",
    github_url: "",
    telegram_url: "",
    youtube_url: "",
    tiktok_url: "",
  });
  const [profileImage, setProfileImage] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [currentImage, setCurrentImage] = useState(null);
  const [currentCv, setCurrentCv] = useState(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/profile").then((res) => {
      const p = res.data || {};
      setForm({
        full_name: p.full_name || "",
        title: p.title || "",
        bio: p.bio || "",
        email: p.email || "",
        phone: p.phone || "",
        location: p.location || "",
        github_url: p.github_url || "",
        telegram_url: p.telegram_url || "",
        youtube_url: p.youtube_url || "",
        tiktok_url: p.tiktok_url || "",
      });
      setCurrentImage(p.profile_image);
      setCurrentCv(p.cv_file);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, val]) => formData.append(key, val));
      if (profileImage) formData.append("profile_image", profileImage);
      if (cvFile) formData.append("cv_file", cvFile);

      const res = await api.put("/profile", formData);
      setCurrentImage(res.data.profile.profile_image);
      setCurrentCv(res.data.profile.cv_file);
      setProfileImage(null);
      setCvFile(null);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="text-xl font-bold text-white">Manage Profile & Social Links</h2>

      {message && (
        <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-300 mb-1">Full Name *</label>
          <input
            type="text"
            required
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Professional Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Phone</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Location</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">GitHub URL</label>
          <input
            type="url"
            placeholder="https://github.com/fkadutakele11-sudo"
            value={form.github_url}
            onChange={(e) => setForm({ ...form, github_url: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Telegram URL</label>
          <input
            type="url"
            placeholder="https://t.me/your_username"
            value={form.telegram_url}
            onChange={(e) => setForm({ ...form, telegram_url: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">YouTube URL</label>
          <input
            type="url"
            placeholder="https://youtube.com/@your_channel"
            value={form.youtube_url}
            onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm text-slate-300 mb-1">TikTok URL</label>
          <input
            type="url"
            placeholder="https://tiktok.com/@your_username"
            value={form.tiktok_url}
            onChange={(e) => setForm({ ...form, tiktok_url: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm text-slate-300 mb-1">Bio / Introduction</label>
          <textarea
            rows="4"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
          ></textarea>
        </div>

        <div>
          <label className="block text-sm text-slate-300 mb-1">Profile Image (JPG, PNG)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setProfileImage(e.target.files[0])}
            className="w-full text-sm text-slate-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700"
          />
          {currentImage && (
            <img
              src={getFileUrl(currentImage)}
              alt="Current profile"
              className="mt-2 w-16 h-16 rounded-full object-cover border border-slate-700"
            />
          )}
        </div>

        <div>
          <label className="block text-sm text-slate-300 mb-1">CV File (PDF, DOC, DOCX)</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setCvFile(e.target.files[0])}
            className="w-full text-sm text-slate-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700"
          />
          {currentCv && (
            <p className="mt-2 text-xs text-emerald-400 flex items-center gap-1">
              <Upload className="w-3.5 h-3.5" /> CV Uploaded: {currentCv.split("/").pop()}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition"
      >
        <Save className="w-4 h-4" />
        {saving ? "Saving..." : "Save Profile"}
      </button>
    </form>
  );
}