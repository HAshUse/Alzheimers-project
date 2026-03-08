import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getStageData } from "../data/stageData";

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const prediction = location.state?.prediction;

  // Redirect if no prediction data
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }
    if (!prediction) {
      navigate("/upload");
    }
  }, [prediction, navigate]);

  if (!prediction) return null;

  const data = getStageData(prediction.stage);
  const stageKnown = data !== null;

  // Fallback neutral theme when stage cannot be determined
  const colorTheme = stageKnown
    ? data.colorTheme
    : {
        badge: "from-slate-500 to-slate-400",
        border: "border-slate-500/30",
        glow: "rgba(148,163,184,0.15)",
        icon: "❓",
        text: "text-slate-400",
        bg: "bg-slate-800/30",
      };
  const precautions = stageKnown ? data.precautions : [];
  const doctors = stageKnown ? data.doctors : [];

  return (
    <div className="min-h-screen pt-24 pb-16 text-slate-100">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8 relative">
        {/* Glow Effects */}
        <div className="absolute top-10 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
        <div
          className="absolute top-40 right-10 w-80 h-80 rounded-full blur-3xl -z-10 animate-pulse"
          style={{ background: colorTheme.glow, animationDelay: "1s" }}
        />

        {/* ── Diagnostic Result Card ── */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Scan <span className="text-gradient">Results</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Your MRI scan has been analyzed. Review your results and
            recommendations below.
          </p>
        </div>

        {/* Stage Summary */}
        <div
          className={`glass-card p-8 rounded-3xl text-center border ${colorTheme.border} mb-12`}
          style={{ boxShadow: `0 8px 32px ${colorTheme.glow}` }}
        >
          <p className="text-slate-400 uppercase tracking-widest text-sm mb-2">
            Detected Stage
          </p>
          <p
            className={`text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${colorTheme.badge} mb-3`}
          >
            {colorTheme.icon} {prediction.stage}
          </p>
          <p className="text-slate-400 text-lg">
            Confidence Score:{" "}
            <span className={`${colorTheme.text} font-bold`}>
              {prediction.confidence}%
            </span>
          </p>
          <button
            onClick={() => navigate("/upload")}
            className="mt-6 text-sm text-slate-400 hover:text-sky-400 transition-colors underline underline-offset-4"
          >
            ← Scan Another MRI
          </button>
        </div>

        {/* ── Unable to Determine Notice ── */}
        {!stageKnown && (
          <div className="glass-card p-6 rounded-2xl border border-slate-600/40 text-center mb-12">
            <p className="text-4xl mb-3">🔍</p>
            <h3 className="text-xl font-bold text-slate-200 mb-2">
              Stage Could Not Be Determined
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-lg mx-auto">
              Our model was unable to confidently classify the uploaded MRI scan.
              This may be due to image quality, scan angle, or an inconclusive
              result. Please consult a neurologist directly for a professional
              diagnosis.
            </p>
          </div>
        )}

        {/* ── Precautions Section (only if stage is known) ── */}
        {stageKnown && (
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 rounded-full bg-gradient-to-b from-sky-400 to-teal-400" />
              <h3 className="text-2xl font-bold text-slate-100">
                Precautions &amp; Recommendations
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {precautions.map((item, i) => (
                <div
                  key={i}
                  className="glass-card rounded-2xl p-5 flex gap-4 border border-slate-700/50 hover:border-sky-500/40 hover:bg-slate-800/50 transition-all duration-300"
                >
                  <span className="text-3xl flex-shrink-0 mt-0.5">{item.icon}</span>
                  <div>
                    <p className="font-semibold text-slate-100 mb-1">{item.title}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Doctors Section (only if stage is known) ── */}
        {stageKnown && (
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-1 h-8 rounded-full bg-gradient-to-b from-indigo-400 to-purple-400" />
              <h3 className="text-2xl font-bold text-slate-100">
                Find a Specialist
              </h3>
            </div>
            <p className="text-slate-400 text-sm mb-6 pl-4">
              These specialists are experienced in Alzheimer's and cognitive
              disorders. Contact them to schedule an in-person appointment.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {doctors.map((doc, i) => (
                <DoctorCard key={i} doc={doc} colorTheme={colorTheme} />
              ))}
            </div>

            {/* Disclaimer */}
            <p className="mt-8 text-center text-slate-500 text-xs">
              ⚕️ Disclaimer: The doctor information provided is for reference
              purposes only. Please verify availability and make an appointment
              directly with the hospital or via the booking link.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}

function DoctorCard({ doc, colorTheme }) {
  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-700/50 hover:border-indigo-500/40 hover:shadow-[0_4px_24px_rgba(99,102,241,0.15)] transition-all duration-300 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-lg font-bold text-slate-100 leading-tight">
            {doc.name}
          </h4>
          <span
            className={`inline-block mt-1 text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${colorTheme.badge} text-white`}
          >
            {doc.specialization}
          </span>
        </div>
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-700/60 border border-slate-600/40 flex items-center justify-center text-2xl">
          👨‍⚕️
        </div>
      </div>

      {/* Hospital & Experience */}
      <div className="flex flex-col gap-1.5 text-sm">
        <div className="flex items-center gap-2 text-slate-300">
          <span className="text-base">🏥</span>
          <span>{doc.hospital}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="text-base">🎓</span>
          <span>{doc.experience} experience</span>
        </div>
      </div>

      {/* Contact Info */}
      <div className="flex flex-col gap-2 text-sm border-t border-slate-700/50 pt-4">
        <a
          href={`tel:${doc.phone}`}
          className="flex items-center gap-2 text-sky-400 hover:text-sky-300 transition-colors group"
        >
          <span className="text-base">📞</span>
          <span className="group-hover:underline">{doc.phone}</span>
        </a>
        <a
          href={`mailto:${doc.email}`}
          className="flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors group"
        >
          <span className="text-base">✉️</span>
          <span className="group-hover:underline truncate">{doc.email}</span>
        </a>
      </div>

      {/* Book Appointment Button */}
      <a
        href={doc.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 w-full text-center bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-300 shadow-[0_4px_12px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_20px_rgba(99,102,241,0.45)] transform hover:-translate-y-0.5 text-sm"
      >
        📅 Book Appointment on Practo
      </a>
    </div>
  );
}
