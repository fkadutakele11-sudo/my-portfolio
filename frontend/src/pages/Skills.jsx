import { useEffect, useState } from "react";
import { Cpu } from "lucide-react";
import api from "../services/api";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/skills")
      .then((res) => setSkills(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Cpu className="w-8 h-8 text-cyan-400" />
          Technical Skills
        </h1>
        <p className="text-slate-400">Technologies, languages, and tools I work with.</p>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading skills...</p>
      ) : skills.length === 0 ? (
        <p className="text-slate-400">No skills added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-white">{skill.skill_name}</h3>
                  <span className="text-xs font-medium text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-full">
                    {skill.category}
                  </span>
                </div>
                <span className="text-sm font-bold text-slate-300">{skill.proficiency}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}