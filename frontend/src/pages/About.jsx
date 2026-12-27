import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Download, User, GraduationCap } from "lucide-react";
import api, { API_BASE_URL, getFileUrl } from "../services/api";

export default function About() {
  const [profile, setProfile] = useState({});
  const [education, setEducation] = useState([]);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    api.get("/profile").then((res) => setProfile(res.data || {})).catch(console.error);
    api.get("/education").then((res) => setEducation(res.data || [])).catch(console.error);
  }, []);

  const imageSrc = profile.profile_image
    ? getFileUrl(profile.profile_image)
    : "/images/profile.jpg";

  const cvHref = profile.cv_file
    ? `${API_BASE_URL}/api/profile/download-cv`
    : "/images/cv.pdf";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">About Me</h1>
      <p className="text-slate-400 mb-10">Get to know my background, goals, and experience.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 text-center">
          <div className="w-36 h-36 mx-auto rounded-full overflow-hidden bg-slate-800 border-2 border-cyan-500/40 flex items-center justify-center mb-4">
            {!imgError ? (
              <img
                src={imageSrc}
                alt={profile.full_name || "Profile"}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-16 h-16 text-slate-500" />
            )}
          </div>
          <h2 className="text-xl font-bold text-white">{profile.full_name || "Portfolio Owner"}</h2>
          <p className="text-cyan-400 text-sm font-medium mb-6">{profile.title}</p>

          <div className="space-y-3 text-left text-sm text-slate-300 border-t border-slate-800 pt-5">
            {profile.email && (
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span className="truncate">{profile.email}</span>
              </div>
            )}
            {profile.phone && (
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>{profile.phone}</span>
              </div>
            )}
            {profile.location && (
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>{profile.location}</span>
              </div>
            )}
          </div>

          <a
            href={cvHref}
            download="Fekadu_Takele_CV.pdf"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-4">Personal Introduction</h3>
            <p className="text-slate-300 leading-relaxed whitespace-pre-line">
              {profile.bio || "No bio added yet."}
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-cyan-400" />
              Educational Summary
            </h3>
            {education.length === 0 ? (
              <p className="text-slate-400 text-sm">No education records yet.</p>
            ) : (
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="border-l-2 border-cyan-500 pl-4">
                    <h4 className="font-semibold text-white">{edu.institution}</h4>
                    <p className="text-sm text-cyan-400">{edu.department} — {edu.qualification}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {edu.start_year} - {edu.end_year || "Present"}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}