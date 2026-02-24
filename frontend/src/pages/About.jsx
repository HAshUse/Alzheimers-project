import React from "react";
import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Title */}
        <h2 className="text-4xl font-bold text-gray-800 text-center">
          About the Project
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          This project focuses on diagnosing and classifying Alzheimer’s disease
          using a deep learning-based Sequential Convolutional Neural Network (CNN).
          The system analyzes MRI brain scans and classifies them into four stages.
        </p>

        {/* Model Info Section */}
        <div className="grid md:grid-cols-2 gap-10 mt-16">

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-xl font-semibold text-blue-600">
              Deep Learning Architecture
            </h3>
            <p className="mt-4 text-gray-600">
              The model uses a Sequential CNN architecture trained on MRI images.
              It consists of convolutional layers, activation functions, pooling layers,
              and fully connected layers for classification.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-xl font-semibold text-blue-600">
              Classification Stages
            </h3>
            <ul className="mt-4 text-gray-600 space-y-2">
              <li>• Non Dementia</li>
              <li>• Very Mild Dementia</li>
              <li>• Mild Dementia</li>
              <li>• Moderate Dementia</li>
            </ul>
          </div>

        </div>

        {/* Workflow Section */}
        <div className="mt-16 bg-white p-10 rounded-2xl shadow">
          <h3 className="text-2xl font-semibold text-gray-800 text-center">
            System Workflow
          </h3>

          <div className="grid md:grid-cols-5 gap-6 mt-10 text-center">

            <WorkflowStep title="Upload MRI" />
            <WorkflowStep title="Preprocessing" />
            <WorkflowStep title="CNN Model" />
            <WorkflowStep title="Classification" />
            <WorkflowStep title="Result Output" />

          </div>
        </div>

      </div>
    </div>
  );
}

function WorkflowStep({ title }) {
  return (
    <div className="bg-slate-100 p-6 rounded-xl hover:shadow-md transition">
      <p className="font-medium text-gray-700">{title}</p>
    </div>
  );
}