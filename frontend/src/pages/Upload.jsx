import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { uploadMRI } from "../server/api";

export default function Upload() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);

  // 🔐 Protect route (JWT check)
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, [navigate]);

  const handleFileChange = (selectedFile) => {
    if (!selectedFile || !selectedFile.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setPrediction(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFileChange(droppedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select an image first.");
      return;
    }

    setLoading(true);

    try {
      const result = await uploadMRI(file);

      if (result.message) {
        alert(result.message);
      } else {
        setPrediction(result);
      }
    } catch (error) {
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 text-slate-100">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-8 relative">
        {/* Glow Effects */}
        <div className="absolute top-10 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Upload <span className="text-gradient">MRI Scan</span>
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Upload a brain MRI image to classify Alzheimer’s stage using our advanced neural network.
          </p>
        </div>

        {/* Upload Box */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => document.getElementById("fileInput").click()}
          className="glass-card border-2 border-dashed border-slate-600/50 rounded-3xl p-12 text-center hover:border-sky-400/50 hover:bg-slate-800/40 transition-all cursor-pointer group shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
        >
          {preview ? (
            <div className="relative inline-block">
              <div className="absolute -inset-2 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <img
                src={preview}
                alt="Preview"
                className="relative mx-auto max-h-72 rounded-xl border border-white/10 shadow-2xl object-cover"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6 py-8">
              <div className="w-24 h-24 rounded-full bg-slate-800/60 flex items-center justify-center border border-slate-600/30 group-hover:scale-110 transition-transform duration-300">
                <span className="text-4xl opacity-80">📁</span>
              </div>
              <div>
                <div className="inline-block bg-slate-700 text-sky-300 border border-slate-600 px-8 py-3 rounded-full font-semibold shadow-lg group-hover:bg-slate-600 transition-all">
                  Choose MRI Image
                </div>
                <p className="text-slate-400 mt-4 tracking-wide text-sm font-medium">or drag & drop file here</p>
              </div>
            </div>
          )}

          <input
            id="fileInput"
            type="file"
            accept="image/*"
            onChange={(e) => handleFileChange(e.target.files[0])}
            className="hidden"
          />
        </div>

        {/* Upload Button */}
        <div className="text-center mt-10">
          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-gradient-to-r from-blue-700 to-sky-600 text-white px-10 py-4 rounded-xl font-bold tracking-wide hover:from-blue-600 hover:to-sky-500 transition-all shadow-[0_4px_15px_rgba(2,132,199,0.3)] hover:shadow-[0_4px_25px_rgba(2,132,199,0.5)] disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing via Neural Network...
              </span>
            ) : "Analyze MRI"}
          </button>
        </div>

        {/* Prediction Result */}
        {prediction && (
          <div className="mt-12 glass-card p-8 rounded-3xl text-center border border-teal-500/20 shadow-[0_8px_30px_rgba(20,184,166,0.15)] transform animate-fade-in-up">
            <h3 className="text-2xl font-bold text-slate-100 mb-6">
              Diagnostic Result
            </h3>

            <div className="inline-block bg-teal-900/40 border border-teal-500/30 px-8 py-4 rounded-2xl mb-4">
              <p className="text-lg text-slate-300 mb-1">Detected Stage</p>
              <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
                {prediction.stage}
              </p>
            </div>

            <p className="mt-4 text-slate-400 font-medium tracking-wide">
              Confidence Score: <span className="text-teal-400 font-bold">{prediction.confidence}%</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}