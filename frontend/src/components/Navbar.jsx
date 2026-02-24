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


import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div
          onClick={() => navigate(token ? "/home" : "/login")}
          className="cursor-pointer font-bold text-blue-600"
        >
          Alzheimer AI
        </div>

        <div className="space-x-4">
          {token ? (
            <>
              <button onClick={() => navigate("/home")}>Home</button>
              <button onClick={() => navigate("/upload")}>Upload</button>
              <button onClick={() => navigate("/about")}>About</button>
              <button
                onClick={logout}
                className="text-red-600 font-semibold"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate("/login")}>Login</button>
              <button onClick={() => navigate("/register")}>Register</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}