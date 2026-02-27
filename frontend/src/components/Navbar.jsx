

import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navItemClass = (path) => {
    const isActive = location.pathname === path;
    return `relative px-3 py-2 transition-all duration-300 ${isActive
      ? "text-sky-300 font-medium"
      : "text-slate-400 hover:text-slate-200"
      }`;
  };

  return (
    <nav className="fixed top-0 w-full glass z-50 border-b-0">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div
          onClick={() => navigate(token ? "/home" : "/login")}
          className="cursor-pointer text-2xl font-bold tracking-wider text-gradient transition-transform hover:scale-105 flex items-center gap-2"
        >
          <span className="text-3xl">🧠</span> Alzheimer AI
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-2 md:space-x-6 items-center">
          {token ? (
            <>
              <button
                className={navItemClass("/home")}
                onClick={() => navigate("/home")}
              >
                Home
              </button>
              <button
                className={navItemClass("/upload")}
                onClick={() => navigate("/upload")}
              >
                Upload
              </button>
              <button
                className={navItemClass("/about")}
                onClick={() => navigate("/about")}
              >
                About
              </button>
              <button
                onClick={logout}
                className="ml-4 px-5 py-2 rounded-full border border-slate-600 text-slate-300 font-medium hover:bg-slate-800 hover:text-white transition-all transform hover:-translate-y-0.5"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className={`text-sm px-3 py-1.5 ${navItemClass("/login")}`}
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="ml-2 px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-sky-300 text-sm font-medium hover:bg-slate-700 hover:border-slate-600 transition-all shadow-[0_4px_10px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.4)] transform hover:-translate-y-0.5"
              >
                Register
              </button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-slate-300 hover:text-sky-300 focus:outline-none transition-colors"
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="h-7 w-7" />
            ) : (
              <Bars3Icon className="h-7 w-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass border-t border-slate-700 shadow-xl absolute w-full left-0 origin-top animate-fade-in-down">
          <div className="px-6 py-6 space-y-4 flex flex-col bg-slate-900/95 backdrop-blur-xl">
            {token ? (
              <>
                <button
                  onClick={() => { navigate("/home"); setIsMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium ${location.pathname === "/home" ? "bg-slate-800/80 text-sky-300 border border-slate-700" : "text-slate-300 hover:bg-slate-800/50"}`}
                >
                  Home
                </button>
                <button
                  onClick={() => { navigate("/upload"); setIsMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium ${location.pathname === "/upload" ? "bg-slate-800/80 text-sky-300 border border-slate-700" : "text-slate-300 hover:bg-slate-800/50"}`}
                >
                  Upload Scan
                </button>
                <button
                  onClick={() => { navigate("/about"); setIsMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium ${location.pathname === "/about" ? "bg-slate-800/80 text-sky-300 border border-slate-700" : "text-slate-300 hover:bg-slate-800/50"}`}
                >
                  About Project
                </button>
                <button
                  onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                  className="w-full text-left px-4 py-3 rounded-xl font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 mt-4 hover:bg-rose-500/20 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => { navigate("/login"); setIsMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium ${location.pathname === "/login" ? "bg-slate-800/80 text-sky-300 border border-slate-700" : "text-slate-300 hover:bg-slate-800/50"}`}
                >
                  Login
                </button>
                <button
                  onClick={() => { navigate("/register"); setIsMobileMenuOpen(false); }}
                  className="w-full text-center mt-2 bg-gradient-to-r from-sky-600 to-blue-700 text-white font-medium px-4 py-3 rounded-xl shadow-lg border border-sky-500/30"
                >
                  Create Account
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}