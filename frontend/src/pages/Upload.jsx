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
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Upload MRI Scan
        </h2>

        <p className="text-center text-gray-600 mt-3">
          Upload a brain MRI image to classify Alzheimer’s stage.
        </p>

        {/* Upload Box */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => document.getElementById("fileInput").click()}
          className="mt-10 border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center bg-white hover:border-blue-500 hover:bg-blue-50 transition cursor-pointer"
        >
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="mx-auto max-h-64 rounded-xl shadow"
            />
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="bg-blue-100 text-blue-600 px-6 py-3 rounded-xl font-semibold shadow-sm">
                Choose MRI Image
              </div>
              <p className="text-gray-500 text-sm">or drag & drop file here</p>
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
        <div className="text-center mt-8">
          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Analyze MRI"}
          </button>
        </div>

        {/* Prediction Result */}
        {prediction && (
          <div className="mt-8 bg-white p-6 rounded-2xl shadow text-center">
            <h3 className="text-xl font-semibold text-gray-800">
              Prediction Result
            </h3>

            <p className="mt-4 text-lg">
              Stage:
              <span className="font-bold text-blue-600 ml-2">
                {prediction.stage}
              </span>
            </p>

            <p className="mt-2 text-gray-600">
              Confidence: {prediction.confidence}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
}