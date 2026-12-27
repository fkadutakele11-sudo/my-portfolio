import { useEffect, useState } from "react";
import { Award, Calendar, ExternalLink } from "lucide-react";
import api from "../services/api";

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/certificates")
      .then((res) => setCertificates(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Award className="w-8 h-8 text-cyan-400" />
          Certificates &amp; Achievements
        </h1>
        <p className="text-slate-400">
          Verified certifications, trainings, and academic achievements.
        </p>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading certificates...</p>
      ) : certificates.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-10 text-center text-slate-400">
          No certificates added yet. Add them from Admin Dashboard!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-cyan-400" />
                  </div>
                  {cert.issue_date && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {cert.issue_date}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{cert.title}</h3>
                <p className="text-sm font-medium text-cyan-400 mb-3">{cert.issuer}</p>
                {cert.description && (
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>
                )}
              </div>

              {cert.credential_url && (
                <div className="pt-4 border-t border-slate-800">
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Credential
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}