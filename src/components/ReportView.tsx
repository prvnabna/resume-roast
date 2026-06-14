import { useState } from "react";
import { AlertCircle, CheckCircle2, Award } from "lucide-react";
import type { AnalysisCheck, AnalysisReport } from "../../shared/analysis";
import { ScoreGauge } from "./ScoreGauge";
import { GlowUpSlider } from "./GlowUpSlider";
import { SuccessCall, GhostRoaster } from "./Illustrations";

export function ReportView({ report }: { report: AnalysisReport }) {
  const [isRoastMode, setIsRoastMode] = useState(false);

  // For Top Problems, we show the checks that failed or are warnings
  const allChecks = Object.values(report.checks).sort((a, b) => a.score - b.score);
  const topProblems = allChecks.filter(c => c.status !== "pass").slice(0, 5);

  return (
    <div className="report-stack" style={{ display: "grid", gap: "2rem", fontFamily: "'Poppins', sans-serif", color: "#1F2937" }}>
      
      {/* 1. Resume Score */}
      <section
        className="panel report-hero"
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          alignItems: "center",
          gap: "2rem",
          background: "linear-gradient(135deg, #F3EEFF 0%, #FAFAFF 100%)",
          border: "2.5px solid #C4B5FD",
          borderRadius: "24px",
          padding: "2rem",
          boxShadow: "0 10px 30px rgba(139,92,246,0.04)"
        }}
      >
        <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
          <SuccessCall size={120} />
          <div>
            <span
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "0.8rem",
                color: "#8B5CF6",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase"
              }}
            >
              RESUME RATING
            </span>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "1.8rem",
                fontWeight: 900,
                color: "#1F2937",
                margin: "0.2rem 0 0.5rem"
              }}
            >
              {ratingBadge(report.careerCard.level)}
            </h2>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "#6B7280", lineHeight: 1.5 }}>
              "{report.careerCard.message}"
            </p>
          </div>
        </div>

        <div style={{ justifySelf: "center" }}>
          <ScoreGauge score={report.atsScore} />
        </div>
      </section>

      {/* Toggle */}
      <section style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ background: "#FAFAFF", border: "1.5px solid #E5E7EB", padding: "6px", borderRadius: "16px", display: "inline-flex", gap: "4px" }}>
          <button
            onClick={() => setIsRoastMode(false)}
            style={{
              padding: "10px 24px",
              borderRadius: "12px",
              border: "none",
              fontSize: "0.9rem",
              fontWeight: 700,
              cursor: "pointer",
              transition: "all 0.2s ease",
              background: !isRoastMode ? "#8B5CF6" : "transparent",
              color: !isRoastMode ? "#FFFFFF" : "#6B7280",
              boxShadow: !isRoastMode ? "0 4px 10px rgba(139,92,246,0.2)" : "none"
            }}
          >
            💼 Professional Analysis
          </button>
          <button
            onClick={() => setIsRoastMode(true)}
            style={{
              padding: "10px 24px",
              borderRadius: "12px",
              border: "none",
              fontSize: "0.9rem",
              fontWeight: 700,
              cursor: "pointer",
              transition: "all 0.2s ease",
              background: isRoastMode ? "#8B5CF6" : "transparent",
              color: isRoastMode ? "#FFFFFF" : "#6B7280",
              boxShadow: isRoastMode ? "0 4px 10px rgba(139,92,246,0.2)" : "none"
            }}
          >
            🔥 Roast Version
          </button>
        </div>
      </section>

      {/* 2. Top Problems & Tone-Adjusted Feedback */}
      <section className="panel" style={{ background: "#FFFFFF", borderRadius: "24px", padding: "2.5rem 2rem", boxShadow: "0 8px 30px rgba(0,0,0,0.02)" }}>
        <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", marginBottom: "1.5rem" }}>
          <GhostRoaster size={110} />
          <div>
            <p className="eyebrow" style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.8rem", color: "#8B5CF6", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
              {isRoastMode ? "THE HARSH TRUTH" : "TOP PROBLEMS"}
            </p>
            <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.5rem", fontWeight: 900, color: "#1F2937", margin: "0.2rem 0 0" }}>
              {isRoastMode ? "Why You're Getting Ghosted" : "Critical Areas for Improvement"}
            </h3>
          </div>
        </div>

        {isRoastMode ? (
          <div className="feedback-grid" style={{ display: "grid", gap: "1rem" }}>
            {report.roastFeedback.map((item, idx) => (
              <article key={idx} style={{ display: "flex", gap: "0.8rem", alignItems: "flex-start", padding: "1.1rem", background: "#FAFAFF", borderRadius: "16px", border: "1.5px solid #F3EEFF" }}>
                <Award size={18} style={{ color: "#8B5CF6", marginTop: "2px", flexShrink: 0 }} />
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#1F2937", lineHeight: 1.5 }}>{item}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="check-list" style={{ display: "grid", gap: "1rem" }}>
            {topProblems.length > 0 ? (
              topProblems.map((check) => <CheckRow key={check.label} check={check} />)
            ) : (
              <p style={{ color: "#10B981", fontWeight: 600 }}>Your resume looks perfect! No critical problems found.</p>
            )}
            
            {report.recommendations.length > 0 && (
              <div style={{ marginTop: "1rem" }}>
                 <h4 style={{ fontSize: "1rem", fontWeight: 800, marginBottom: "0.8rem" }}>Actionable Recommendations</h4>
                 <ul style={{ display: "grid", gap: "0.8rem", padding: 0, margin: 0, listStyle: "none" }}>
                    {report.recommendations.map((item, idx) => (
                      <li key={idx} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", fontSize: "0.88rem", color: "#6B7280", lineHeight: 1.45 }}>
                        <span style={{ color: "#8B5CF6", fontWeight: 800 }}>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                 </ul>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 3. Achievement Rewrites */}
      <section className="panel" style={{ background: "#FFFFFF", borderRadius: "24px", padding: "2rem", boxShadow: "0 8px 30px rgba(0,0,0,0.02)" }}>
        <p className="eyebrow" style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.8rem", color: "#8B5CF6", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          RESUME GLOW-UP
        </p>
        <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.3rem", fontWeight: 800, color: "#1F2937", margin: "0.2rem 0 1.2rem" }}>
          Achievement Rewrites
        </h3>
        
        {(!report.glowUps || report.glowUps.length === 0) ? (
          <div style={{ padding: "2rem", textAlign: "center", background: "#FAFAFF", borderRadius: "16px", border: "1.5px dashed #E5E7EB" }}>
            <p style={{ margin: 0, color: "#6B7280", fontSize: "0.95rem" }}>
              No specific achievement glow-ups were generated for this resume. Try adding more detail to your bullets!
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "1.8rem" }}>
            {report.glowUps.map((item, idx) => (
              <GlowUpSlider
                key={idx}
                title={item?.title}
                before={item?.before}
                after={item?.after}
              />
            ))}
          </div>
        )}
      </section>

      {/* 4. Keyword Analysis (Only if JD provided) */}
      {report.keywordMatch && (report.keywordMatch.missingKeywords?.length > 0 || report.keywordMatch.matchedKeywords?.length > 0) && (
        <section className="panel" style={{ background: "#FFFFFF", borderRadius: "24px", padding: "2rem", boxShadow: "0 8px 30px rgba(0,0,0,0.02)" }}>
          <p className="eyebrow" style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.8rem", color: "#8B5CF6", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            KEYWORD ANALYSIS
          </p>
          <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.3rem", fontWeight: 800, color: "#1F2937", margin: "0.2rem 0 1.2rem" }}>
            ATS & Keyword Match
          </h3>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
            <div>
              <h4 style={{ fontSize: "0.9rem", color: "#10B981", fontWeight: 700, marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <CheckCircle2 size={16} /> Matched Keywords
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {report.keywordMatch.matchedKeywords?.length > 0 ? report.keywordMatch.matchedKeywords.map(kw => (
                  <span key={kw} style={{ background: "rgba(16,185,129,0.1)", color: "#10B981", padding: "4px 10px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 600 }}>{kw}</span>
                )) : <span style={{ fontSize: "0.8rem", color: "#6B7280" }}>None found.</span>}
              </div>
            </div>
            
            <div>
              <h4 style={{ fontSize: "0.9rem", color: "#EF4444", fontWeight: 700, marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <AlertCircle size={16} /> Missing Keywords
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {report.keywordMatch.missingKeywords?.length > 0 ? report.keywordMatch.missingKeywords.map(kw => (
                  <span key={kw} style={{ background: "rgba(239,68,68,0.1)", color: "#EF4444", padding: "4px 10px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 600 }}>{kw}</span>
                )) : <span style={{ fontSize: "0.8rem", color: "#6B7280" }}>None missing!</span>}
              </div>
            </div>
          </div>
          
          {report.keywordMatch.recommendedKeywords && report.keywordMatch.recommendedKeywords.length > 0 && (
            <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid #E5E7EB" }}>
              <h4 style={{ fontSize: "0.9rem", color: "#8B5CF6", fontWeight: 700, marginBottom: "0.8rem" }}>ATS Recommendations</h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {report.keywordMatch.recommendedKeywords.map(kw => (
                  <span key={kw} style={{ background: "#F3EEFF", color: "#8B5CF6", border: "1px dashed #C4B5FD", padding: "4px 10px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 600 }}>{kw}</span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 5. Final Verdict */}
      <section className="panel" style={{ background: "linear-gradient(135deg, #1F2937 0%, #111827 100%)", borderRadius: "24px", padding: "2.5rem", boxShadow: "0 10px 40px rgba(0,0,0,0.15)", color: "#FFFFFF" }}>
        <p className="eyebrow" style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.8rem", color: "#C4B5FD", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          FINAL VERDICT
        </p>
        <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.6rem", fontWeight: 900, color: "#FFFFFF", margin: "0.2rem 0 1rem" }}>
          Recruiter's Summary
        </h3>
        <p style={{ fontSize: "1.05rem", lineHeight: 1.6, color: "#D1D5DB", margin: 0, fontStyle: "italic" }}>
          "{isRoastMode ? (report.roastFeedback[report.roastFeedback.length - 1] || report.recruiterSimulation.decisionReason) : report.recruiterSimulation.decisionReason}"
        </p>
      </section>

    </div>
  );
}

function CheckRow({ check }: { check: AnalysisCheck }) {
  const isPassed = check.status === "pass";
  return (
    <article
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr",
        gap: "0.8rem",
        alignItems: "start",
        padding: "12px 16px",
        background: isPassed ? "rgba(16,185,129,0.04)" : "rgba(245,158,11,0.04)",
        border: isPassed ? "1px solid rgba(16,185,129,0.12)" : "1px solid rgba(245,158,11,0.12)",
        borderRadius: "12px"
      }}
    >
      <div style={{ display: "inline-flex", marginTop: "2px" }}>
        {isPassed ? (
          <CheckCircle2 size={18} style={{ color: "#10B981" }} />
        ) : (
          <AlertCircle size={18} style={{ color: "#F59E0B" }} />
        )}
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
          <strong style={{ fontSize: "0.9rem", fontWeight: 700, color: "#1F2937" }}>{check.label}</strong>
          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: isPassed ? "#10B981" : "#F59E0B" }}>
            {check.score}/100
          </span>
        </div>
        <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280", lineHeight: 1.4 }}>
          {check.detail}
        </p>
      </div>
    </article>
  );
}

function ratingBadge(level: string) {
  if (level.includes("🤡") || level.toLowerCase().includes("work")) {
    return "🤡 Needs Major Work";
  }
  if (level.includes("😬") || level.toLowerCase().includes("improving")) {
    return "😬 Improving";
  }
  if (level.includes("🔥") || level.toLowerCase().includes("strong")) {
    return "🔥 Strong Candidate";
  }
  return "🚀 Interview Ready";
}
