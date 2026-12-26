import { useEffect, useState } from "react";
import { Trash2, CheckCheck, MailOpen } from "lucide-react";
import api from "../../services/api";

export default function MessagesManager({ onUpdate }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMessages = async () => {
    try {
      const res = await api.get("/messages");
      setMessages(res.data || []);
      if (onUpdate) onUpdate();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const markRead = async (id) => {
    await api.put(`/messages/${id}/read`);
    loadMessages();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    await api.delete(`/messages/${id}`);
    loadMessages();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white">Contact Messages</h2>

      {loading ? (
        <p className="text-slate-400 text-sm">Loading messages...</p>
      ) : messages.length === 0 ? (
        <p className="text-slate-400 text-sm">No messages received yet.</p>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-5 rounded-xl border ${
                msg.status === "unread"
                  ? "bg-slate-900 border-cyan-500/40"
                  : "bg-slate-950/60 border-slate-800"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <span className="font-bold text-white">{msg.full_name}</span>
                  <span className="text-slate-400 text-sm ml-2">({msg.email})</span>
                  {msg.status === "unread" && (
                    <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                      New
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {msg.status === "unread" && (
                    <button
                      onClick={() => markRead(msg.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-400"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      Mark Read
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(msg.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-xs text-red-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
              {msg.subject && (
                <p className="text-sm font-medium text-cyan-400 mb-1 flex items-center gap-1.5">
                  <MailOpen className="w-3.5 h-3.5" />
                  {msg.subject}
                </p>
              )}
              <p className="text-slate-300 text-sm whitespace-pre-line">{msg.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}