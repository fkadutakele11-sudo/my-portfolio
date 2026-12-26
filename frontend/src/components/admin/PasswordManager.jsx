import { useEffect, useState } from "react";
import { KeyRound, User, Save } from "lucide-react";
import api from "../../services/api";

export default function PasswordManager() {
  // Username state
  const [currentUsername, setCurrentUsername] = useState("");
  const [usernameForm, setUsernameForm] = useState({ newUsername: "", currentPassword: "" });
  const [usernameStatus, setUsernameStatus] = useState({ type: "", text: "" });
  const [savingUsername, setSavingUsername] = useState(false);

  // Password state
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [pwStatus, setPwStatus] = useState({ type: "", text: "" });
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    api.get("/auth/me").then((res) => {
      const uname = res.data?.admin?.username || "";
      setCurrentUsername(uname);
      setUsernameForm((prev) => ({ ...prev, newUsername: uname }));
    });
  }, []);

  const handleUsernameSubmit = async (e) => {
    e.preventDefault();
    setUsernameStatus({ type: "", text: "" });
    setSavingUsername(true);

    try {
      const res = await api.put("/auth/change-username", usernameForm);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("admin", JSON.stringify(res.data.admin));
      setCurrentUsername(res.data.admin.username);
      setUsernameForm({ newUsername: res.data.admin.username, currentPassword: "" });
      setUsernameStatus({ type: "success", text: res.data.message });
    } catch (err) {
      setUsernameStatus({
        type: "error",
        text: err.response?.data?.message || "Failed to update username.",
      });
    } finally {
      setSavingUsername(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwStatus({ type: "", text: "" });

    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwStatus({ type: "error", text: "New passwords do not match." });
      return;
    }

    setSavingPw(true);
    try {
      const res = await api.put("/auth/change-password", {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      setPwStatus({ type: "success", text: res.data.message });
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setPwStatus({
        type: "error",
        text: err.response?.data?.message || "Failed to change password.",
      });
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Change Username Form */}
      <form
        onSubmit={handleUsernameSubmit}
        className="space-y-4 bg-slate-950/60 p-6 rounded-2xl border border-slate-800"
      >
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <User className="w-5 h-5 text-cyan-400" />
          Change Admin Username
        </h2>
        <p className="text-xs text-slate-400">
          Current Username: <span className="text-cyan-400 font-semibold">{currentUsername}</span>
        </p>

        {usernameStatus.text && (
          <div
            className={`p-3 rounded-xl text-sm border ${
              usernameStatus.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                : "bg-red-500/10 border-red-500/30 text-red-300"
            }`}
          >
            {usernameStatus.text}
          </div>
        )}

        <div>
          <label className="block text-sm text-slate-300 mb-1">New Username</label>
          <input
            type="text"
            required
            value={usernameForm.newUsername}
            onChange={(e) => setUsernameForm({ ...usernameForm, newUsername: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-300 mb-1">Confirm with Current Password</label>
          <input
            type="password"
            required
            value={usernameForm.currentPassword}
            onChange={(e) => setUsernameForm({ ...usernameForm, currentPassword: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white"
          />
        </div>

        <button
          type="submit"
          disabled={savingUsername}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
        >
          <Save className="w-4 h-4" />
          {savingUsername ? "Updating..." : "Update Username"}
        </button>
      </form>

      {/* Change Password Form */}
      <form
        onSubmit={handlePasswordSubmit}
        className="space-y-4 bg-slate-950/60 p-6 rounded-2xl border border-slate-800"
      >
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <KeyRound className="w-5 h-5 text-cyan-400" />
          Change Admin Password
        </h2>

        {pwStatus.text && (
          <div
            className={`p-3 rounded-xl text-sm border ${
              pwStatus.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                : "bg-red-500/10 border-red-500/30 text-red-300"
            }`}
          >
            {pwStatus.text}
          </div>
        )}

        <div>
          <label className="block text-sm text-slate-300 mb-1">Current Password</label>
          <input
            type="password"
            required
            value={pwForm.currentPassword}
            onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-300 mb-1">New Password (min 6 chars)</label>
          <input
            type="password"
            required
            value={pwForm.newPassword}
            onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-300 mb-1">Confirm New Password</label>
          <input
            type="password"
            required
            value={pwForm.confirmPassword}
            onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
            className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white"
          />
        </div>

        <button
          type="submit"
          disabled={savingPw}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
        >
          <Save className="w-4 h-4" />
          {savingPw ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}