import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Code2, Shield } from "lucide-react";

function VerticalDotsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <circle cx="12" cy="5" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="12" cy="19" r="2" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef(null);

  const mainLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const moreLinks = [
    { name: "Skills", path: "/skills" },
    { name: "Education", path: "/education" },
    { name: "Services", path: "/services" },
    { name: "Certificates", path: "/certificates" },
  ];

  // ከ ⋮ ሳጥኑ ውጭ ሲነካ በራሱ እንዲዘጋ
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const linkClass = ({ isActive }) =>
    `text-base font-semibold transition-colors duration-200 ${
      isActive ? "text-cyan-400" : "text-slate-200 hover:text-cyan-400"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-white font-bold text-2xl">
            <Code2 className="w-7 h-7 text-cyan-400" />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Portfolio
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7">
            {mainLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={linkClass}>
                {link.name}
              </NavLink>
            ))}

            {/* ⋮ More Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="flex items-center justify-center p-2 rounded-lg text-slate-200 hover:text-cyan-400 hover:bg-slate-800/80 transition"
                aria-label="More menu"
                title="More pages"
              >
                <VerticalDotsIcon />
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                  {moreLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setMoreOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 text-base font-medium transition ${
                          isActive
                            ? "text-cyan-400 bg-slate-800/60"
                            : "text-slate-200 hover:text-cyan-400 hover:bg-slate-800/60"
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/admin/login"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-base font-semibold border border-slate-700 transition"
            >
              <Shield className="w-4 h-4 text-cyan-400" />
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-300 hover:text-white p-2"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-2.5">
          {[...mainLinks, ...moreLinks].map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block py-1.5 text-base font-semibold ${
                  isActive ? "text-cyan-400" : "text-slate-200 hover:text-cyan-400"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Link
            to="/admin/login"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 text-white text-base font-semibold border border-slate-700 mt-2"
          >
            <Shield className="w-4 h-4 text-cyan-400" />
            Admin Login
          </Link>
        </div>
      )}
    </nav>
  );
}