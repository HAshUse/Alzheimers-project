import React from "react";
import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-12 text-slate-100">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8 relative">

        {/* Decorative backgrounds */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-40 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>

        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            About the <span className="text-gradient">Project</span>
          </h2>
          <p className="text-center text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
            This project focuses on diagnosing and classifying Alzheimer’s disease
            using a state-of-the-art deep learning Sequential Convolutional Neural Network (CNN).
            The system analyzes MRI brain scans and classifies them into four stages with high precision.
          </p>
        </div>

        {/* Model Info Section */}
        <div className="grid md:grid-cols-2 gap-8 mt-12 relative z-10">
          <div className="glass-card p-8 rounded-3xl border border-white/10 hover:border-sky-400/30 transition-colors group shadow-lg">
            <div className="bg-sky-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-sky-400/20 group-hover:scale-110 transition-transform">
              <span className="text-2xl">🧠</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Deep Learning Architecture
            </h3>
            <p className="text-slate-300 leading-relaxed">
              The model utilizes a Sequential CNN architecture trained specifically on Alzheimer's MRI datasets.
              It employs complex convolutional layers, advanced activation functions, pooling layers,
              and fully connected dense layers to identify microscopic neural deteriorations.
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/10 hover:border-teal-400/30 transition-colors group shadow-lg">
            <div className="bg-teal-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-teal-400/20 group-hover:scale-110 transition-transform">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Classification Stages
            </h3>
            <ul className="text-slate-300 space-y-3 mt-4">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
                <span className="font-medium text-white">Non Dementia</span> - Healthy brain structure
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.5)]"></div>
                <span className="font-medium text-white">Very Mild Dementia</span> - Earliest signs of cognitive decline
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.5)]"></div>
                <span className="font-medium text-white">Mild Dementia</span> - Noticeable memory loss
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.5)]"></div>
                <span className="font-medium text-white">Moderate Dementia</span> - Significant neural damage
              </li>
            </ul>
          </div>
        </div>

        {/* Workflow Section */}
        <div className="mt-16 glass-card p-10 rounded-3xl relative z-10 border border-white/10 shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-teal-600/5 rounded-3xl pointer-events-none"></div>

          <h3 className="text-3xl font-bold text-white text-center mb-12">
            System Workflow
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 text-center">
            <WorkflowStep icon="📂" title="Upload MRI" delay="0" />
            <WorkflowStep icon="⚙️" title="Processing" delay="100" />
            <WorkflowStep icon="🕸️" title="CNN Model" delay="200" />
            <WorkflowStep icon="🔍" title="Classification" delay="300" />
            <WorkflowStep icon="✅" title="Result Output" delay="400" />
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkflowStep({ icon, title, delay }) {
  return (
    <div
      className="glass p-6 rounded-2xl hover:bg-slate-800/50 transition-all cursor-default border border-white/5 hover:border-sky-400/20 group shadow-md"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-3xl mb-3 transform group-hover:-translate-y-2 transition-transform duration-300 opacity-90">{icon}</div>
      <p className="font-semibold text-slate-200 text-sm tracking-wide">{title}</p>
    </div>
  );
}