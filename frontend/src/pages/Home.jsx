import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Alzheimer’s Disease
            <span className="text-blue-600"> Detection System</span>
          </h2>

          <p className="mt-6 text-gray-600 text-lg">
            An AI-powered deep learning system that analyzes MRI scans and
            classifies Alzheimer’s stages with high accuracy. Upload brain MRI
            images and receive instant predictions.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => navigate("/upload")}
              className="cursor-pointer bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow"
            >
              Upload MRI
            </button>

            <button
              onClick={() => navigate("/about")}
              className="cursor-pointer border border-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="flex justify-center">
          <div className="relative w-80 h-80 bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl shadow-xl flex items-center justify-center overflow-hidden">
            <div className="text-6xl opacity-80">🧠</div>

            {/* Glow layer */}
            <div
              className="absolute left-0 w-full h-6 
                bg-gradient-to-r from-transparent via-emerald-400 to-transparent 
                opacity-40 blur-md animate-scan"
            ></div>

            {/* Core laser line */}
            <div
              className="absolute left-0 w-full h-1.5 
                bg-emerald-400 animate-scan"
            ></div>

            <p className="absolute bottom-4 text-blue-700 font-medium">
              AI Processing Simulation
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <FeatureCard
            title="Deep Learning Model"
            desc="Sequential CNN architecture trained on MRI brain scans for accurate classification."
          />

          <FeatureCard
            title="Stage Classification"
            desc="Detects Non Dementia, Very Mild, Mild, and Moderate Alzheimer stages."
          />

          <FeatureCard
            title="Fast & Reliable"
            desc="Upload MRI images and receive predictions within seconds."
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="p-6 rounded-2xl border bg-slate-50 hover:shadow-md transition">
      <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
      <p className="mt-3 text-gray-600">{desc}</p>
    </div>
  );
}