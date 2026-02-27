// import { useNavigate } from "react-router-dom";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

//   const logout = () => {
//     localStorage.removeItem("isLoggedIn");
//     navigate("/");
//   };

//   return (
//     <nav className="w-full bg-white shadow-sm border-b">
//       <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
//         <div onClick={() => navigate("/")} className="cursor-pointer font-bold text-blue-600">
//           Alzheimer AI
//         </div>

//         <div className="space-x-4">
//           {isLoggedIn && (
//             <>
//               <button onClick={() => navigate("/home")}>Home</button>
//               <button onClick={() => navigate("/upload")}>Upload</button>
//               <button onClick={() => navigate("/about")}>About</button>
//               <button
//                 onClick={logout}
//                 className="text-red-600 font-semibold"
//               >
//                 Logout
//               </button>
//             </>
//           )}

//           {!isLoggedIn && (
//             <>
//               <button onClick={() => navigate("/login")}>Login</button>
//               <button onClick={() => navigate("/register")}>Register</button>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }


import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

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
          className="cursor-pointer text-2xl font-bold tracking-wider text-gradient transition-transform hover:scale-105"
        >
          Alzheimer AI
        </div>

        <div className="space-x-2 md:space-x-6 flex items-center">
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
                className={navItemClass("/login")}
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="ml-2 px-5 py-2 rounded-full bg-slate-800 border border-slate-700 text-sky-300 font-medium hover:bg-slate-700 hover:border-slate-600 transition-all shadow-[0_4px_10px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.4)] transform hover:-translate-y-0.5"
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}