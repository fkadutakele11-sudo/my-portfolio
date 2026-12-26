import { useEffect, useState } from "react";
import { GraduationCap, Calendar, Building2 } from "lucide-react";
import api from "../services/api";

export default function Education() {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/education")
      .then((res) => setEducation(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <GraduationCap className="w-8 h-8 text-cyan-400" />
          Education
        </h1>
        <p className="text-slate-400">My academic background and qualifications.</p>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading education...</p>
      ) : education.length === 0 ? (
        <p className="text-slate-400">No education records found.</p>
      ) : (
        <div className="space-y-6">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/40 transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-cyan-400" />
                  {edu.institution}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-sm text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 w-fit">
                  <Calendar className="w-4 h-4" />
                  {edu.start_year} - {edu.end_year || "Present"}
                </span>
              </div>
              <p className="text-slate-200 font-medium">{edu.department}</p>
              <p className="text-slate-400 text-sm mt-1">{edu.qualification}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}