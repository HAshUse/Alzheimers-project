import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen text-slate-100 pb-20 pt-24">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div className="z-10">
          <div className="inline-block px-4 py-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 text-indigo-300 text-sm font-semibold mb-6 tracking-wide shadow-[0_0_10px_rgba(99,102,241,0.2)]">
            ✨ Neural Network Powered
          </div>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
            Alzheimer’s Disease
            <br />
            <span className="text-gradient">Detection System</span>
          </h2>

          <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-lg mb-10">
            An AI-powered deep learning system that analyzes MRI scans and
            classifies Alzheimer’s stages with high accuracy. Upload brain MRI
            images and receive instant predictions.
          </p>

          <div className="flex flex-wrap gap-5">
            <button
              onClick={() => navigate("/upload")}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold tracking-wide hover:from-blue-500 hover:to-indigo-500 transition-all shadow-[0_0_20px_rgba(79,70,229,0.5)] hover:shadow-[0_0_30px_rgba(79,70,229,0.7)] transform hover:-translate-y-1"
            >
              Upload MRI Scan
            </button>

            <button
              onClick={() => navigate("/about")}
              className="px-8 py-4 rounded-xl glass font-bold text-slate-200 hover:text-white hover:bg-white/10 transition-all border border-white/20 hover:border-white/40 transform hover:-translate-y-1"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="flex justify-center relative z-10">
          {/* Decorative background glow behind the card */}
          <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 to-indigo-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>

          <div className="relative w-80 h-80 rounded-3xl glass-card border border-white/20 flex flex-col items-center justify-center overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform hover:scale-105 transition-transform duration-500">
            <div className="text-7xl mb-4 transform group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
              🧠
            </div>

            {/* Glow layer */}
            <div
              className="absolute left-0 w-full h-8 
                bg-gradient-to-b from-transparent via-rose-500 to-transparent 
                opacity-60 blur-md animate-scan"
            ></div>

            {/* Core laser line */}
            <div
              className="absolute left-0 w-full h-1 
                bg-rose-400 animate-scan shadow-[0_0_10px_rgba(251,113,133,0.8)]"
            ></div>

            <p className="absolute bottom-6 font-semibold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-indigo-400 uppercase text-sm">
              AI Processing
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 mt-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon="⚡"
            title="Deep Learning Model"
            desc="Sequential CNN architecture trained on MRI brain scans for highly accurate classification."
            glowColor="rgba(59,130,246,0.3)" /* Blue glow */
          />

          <FeatureCard
            icon="🔬"
            title="Stage Classification"
            desc="Expertly detects Non Dementia, Very Mild, Mild, and Moderate Alzheimer stages."
            glowColor="rgba(244,63,94,0.3)" /* Rose glow */
          />

          <FeatureCard
            icon="⏱️"
            title="Fast & Reliable"
            desc="Upload your MRI images and receive clinical-grade predictions within seconds."
            glowColor="rgba(168,85,247,0.3)" /* Purple glow */
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc, glowColor }) {
  return (
    <div
      className="p-8 rounded-2xl glass-card transition-all duration-300 transform hover:-translate-y-2 hover:border-white/30 group relative overflow-hidden"
      style={{ '--hover-glow': glowColor }}
    >
      {/* Dynamic hover gradient background */}
      <div
        className="absolute -inset-full w-[300%] h-[300%] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-full blur-3xl -z-10"
        style={{
          background: `radial-gradient(circle at center, ${glowColor} 0%, transparent 60%)`,
          top: '-100%', left: '-100%'
        }}
      ></div>

      <div className="text-4xl mb-4 bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/20 shadow-inner">
        {icon}
      </div>
      <h3 className="font-bold text-xl text-white mb-3 tracking-wide">{title}</h3>
      <p className="text-slate-300 leading-relaxed">{desc}</p>
    </div>
  );
}