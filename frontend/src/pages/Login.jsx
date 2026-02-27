// import React, { useState } from "react";
// import Navbar from "../components/Navbar";
// import { EnvelopeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     const user = JSON.parse(localStorage.getItem("user"));

//     if (!user) {
//       alert("No account found. Please register.");
//       return;
//     }

//     if (email === user.email && password === user.password) {
//       localStorage.setItem("isLoggedIn", "true");
//       navigate("/home");
//     } else {
//       alert("Invalid email or password");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Navbar />

//       <div className="flex justify-center items-center py-20 px-4">
//         <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
//           <h2 className="text-2xl font-bold text-center text-gray-800">
//             Login to Alzheimer AI
//           </h2>

//           <form onSubmit={handleLogin} className="mt-8 space-y-6">
//             <div className="relative">
//               <EnvelopeIcon className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg"
//               />
//             </div>

//             <div className="relative">
//               <LockClosedIcon className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg"
//               />
//             </div>

//             <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold">
//               Login
//             </button>
//             <p className="text-center text-sm text-gray-600 mt-6">
//             Don’t have an account?{" "}
//             <span
//               onClick={() => navigate("/register")}
//               className="text-blue-600 font-medium cursor-pointer hover:underline"
//             >
//               Register
//             </span>
//           </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../server/api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const res = await loginUser(form);

    if (res.token) {
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      navigate("/home");
    } else {
      setError(res.message || "Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col justify-center text-slate-100">
      <Navbar />
      <div className="flex justify-center items-center px-4">
        {/* Glow decoration behind the auth card */}
        <div className="absolute w-96 h-96 bg-sky-600/10 rounded-full blur-3xl rounded-full"></div>
        <div className="absolute w-72 h-72 bg-blue-600/10 rounded-full blur-3xl rounded-full translate-x-20 translateY-20"></div>

        <div className="relative glass-card w-full max-w-md p-10 rounded-3xl shadow-2xl border border-white/10 transform hover:scale-[1.01] transition-transform duration-300">
          <h2 className="text-3xl font-bold text-center mb-2">
            Welcome <span className="text-gradient">Back</span>
          </h2>
          <p className="text-slate-400 text-center mb-8 text-sm">
            Sign in to access your Alzheimer AI dashboard
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-500/30 text-rose-200 rounded-xl text-sm text-center font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 ml-1">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl glass-input placeholder-slate-500 focus:ring-2 focus:ring-sky-500/30"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 ml-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl glass-input placeholder-slate-500 focus:ring-2 focus:ring-sky-500/30"
                required
              />
            </div>

            <button className="w-full mt-4 bg-gradient-to-r from-blue-700 to-sky-600 text-white py-3.5 rounded-xl font-bold tracking-wide hover:from-blue-600 hover:to-sky-500 transition-all shadow-[0_4px_15px_rgba(2,132,199,0.3)] hover:shadow-[0_4px_25px_rgba(2,132,199,0.5)] transform hover:-translate-y-0.5">
              Sign In
            </button>
          </form>

          <p className="text-center text-sm text-slate-400 mt-8">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-sky-400 font-semibold cursor-pointer hover:text-sky-300 hover:underline transition-colors"
            >
              Create one
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}