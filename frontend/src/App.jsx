import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import About from "./pages/About";
import Results from "./pages/Results";

const router = createBrowserRouter([
  {
    path: "/",          
    element: <Login />,
  },
  {
    path: "/login",     
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/upload",
    element: <Upload />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/results",
    element: <Results />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}