import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Code2, GitBranch } from "lucide-react";
import api from "../services/api";

export default function Footer() {
  const [githubUrl, setGithubUrl] = useState("");

  useEffect(() => {
    api
      .get("/profile")
      .then((res) => setGithubUrl(res.data?.github_url || ""))
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-200 font-semibold">
          <Code2 className="w-5 h-5 text-cyan-400" />
          <span>Personal Portfolio</span>
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-sm">
          <Link to="/" className="hover:text-cyan-400 transition">Home</Link>
          <Link to="/about" className="hover:text-cyan-400 transition">About</Link>
          <Link to="/projects" className="hover:text-cyan-400 transition">Projects</Link>
          <Link to="/contact" className="hover:text-cyan-400 transition">Contact</Link>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-cyan-400 transition"
            >
              <GitBranch className="w-4 h-4" />
              GitHub
            </a>
          )}
        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}