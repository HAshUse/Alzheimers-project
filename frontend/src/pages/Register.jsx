// import React, { useState } from "react";
// import Navbar from "../components/Navbar";
// import { UserIcon, EnvelopeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
// import { useNavigate } from "react-router-dom";


// export default function Register() {
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleRegister = (e) => {
//     e.preventDefault();

//     if (!name || !email || !password) {
//       alert("All fields are required");
//       return;
//     }

//     localStorage.setItem(
//       "user",
//       JSON.stringify({ name, email, password })
//     );

//     alert("Registration successful. Please login.");
//     navigate("/");
//   };

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Navbar />

//       <div className="flex justify-center items-center py-20 px-4">
//         <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
//           <h2 className="text-2xl font-bold text-center text-gray-800">
//             Create Account
//           </h2>

//           <form onSubmit={handleRegister} className="mt-8 space-y-6">
//             <div className="relative">
//               <UserIcon className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 onChange={(e) => setName(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg"
//               />
//             </div>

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

//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold"
//             >
//               Register
//             </button>
//             <p className="text-center text-sm text-gray-600 mt-6">
//             Already have an account?{" "}
//             <span
//               onClick={() => navigate("/login")}
//               className="text-blue-600 font-medium cursor-pointer hover:underline"
//             >
//               Login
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
import { registerUser } from "../server/api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const { confirmPassword, ...submitForm } = form;
    const res = await registerUser(submitForm);

    if (res.token) {
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      navigate("/home");
    } else {
      setError(res.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col justify-center text-slate-100">
      <Navbar />
      <div className="flex justify-center items-center px-4">
        {/* Glow decoration behind the auth card */}
        <div className="absolute w-96 h-96 bg-sky-600/10 rounded-full blur-3xl rounded-full translate-x-10"></div>
        <div className="absolute w-72 h-72 bg-blue-600/10 rounded-full blur-3xl rounded-full -translate-x-20 translateY-20"></div>

        <div className="relative glass-card w-full max-w-md p-10 rounded-3xl shadow-2xl border border-white/10 transform hover:scale-[1.01] transition-transform duration-300">
          <h2 className="text-3xl font-bold text-center mb-2">
            Create an <span className="text-gradient">Account</span>
          </h2>
          <p className="text-slate-400 text-center mb-8 text-sm">
            Join us to use the Alzheimer AI detection system
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-500/30 text-rose-200 rounded-xl text-sm text-center font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 ml-1">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl glass-input placeholder-slate-500 focus:ring-2 focus:ring-sky-500/30"
                required
              />
            </div>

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
                minLength={6}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 ml-1">Confirm Password</label>
              <input
                type="password"
                placeholder="••••••••"
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 rounded-xl glass-input placeholder-slate-500 focus:ring-2 focus:ring-sky-500/30"
                required
                minLength={6}
              />
            </div>

            <button className="w-full mt-6 bg-gradient-to-r from-blue-700 to-sky-600 text-white py-3.5 rounded-xl font-bold tracking-wide hover:from-blue-600 hover:to-sky-500 transition-all shadow-[0_4px_15px_rgba(2,132,199,0.3)] hover:shadow-[0_4px_25px_rgba(2,132,199,0.5)] transform hover:-translate-y-0.5">
              Register Now
            </button>
          </form>

          <p className="text-center text-sm text-slate-400 mt-8">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-sky-400 font-semibold cursor-pointer hover:text-sky-300 hover:underline transition-colors"
            >
              Sign In
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}