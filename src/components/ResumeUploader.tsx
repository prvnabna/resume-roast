import { FileText, Sparkles, UploadCloud, X } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { RoastMode } from "../../shared/analysis";
import { useAnalysis } from "../contexts/AnalysisContext";
import { ScannerAnim } from "./Illustrations";



const scanSteps = [
  "👀 Recruiter Opening Resume",
  "📄 Reading Resume",
  "📊 Calculating ATS Score",
  "💼 Reviewing Projects",
  "🚩 Detecting Weak Areas",
  "🤖 Generating Feedback"
];

const scanLogs = [
  "Bypassing generic bullet points...",
  "Running ATS scanner filters...",
  "Looking for quantifiable impact metrics...",
  "Checking layout scan readability...",
  "Red flags detected...",
  "Crafting brutal AI remarks..."
];

export function ResumeUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [jobFile, setJobFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");

  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [currentLogText, setCurrentLogText] = useState("");

  const resumeInput = useRef<HTMLInputElement | null>(null);
  const jobInput = useRef<HTMLInputElement | null>(null);
  const { analyzeResume } = useAnalysis();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAnalyzing) return;

    // Cycle steps based on progress
    const stepInterval = setInterval(() => {
      setCurrentStepIdx((prev) => {
        if (prev < scanSteps.length - 1) return prev + 1;
        return prev;
      });
    }, 2500);

    // Cycle funny live logs
    let logIdx = 0;
    const logInterval = setInterval(() => {
      setCurrentLogText(scanLogs[logIdx]);
      logIdx = (logIdx + 1) % scanLogs.length;
    }, 1100);

    return () => {
      clearInterval(stepInterval);
      clearInterval(logInterval);
    };
  }, [isAnalyzing]);

  const selectResume = (candidate?: File) => {
    setError("");
    if (!candidate) return;
    if (!candidate.name.toLowerCase().endsWith(".pdf") && candidate.type !== "application/pdf") {
      setError("Please upload a PDF resume.");
      return;
    }
    if (candidate.size > 6 * 1024 * 1024) {
      setError("Resume must be under 6MB.");
      return;
    }
    setFile(candidate);
  };

  const selectJobFile = (candidate?: File) => {
    setError("");
    if (!candidate) return;
    const isAllowed = /\.(pdf|txt|md)$/i.test(candidate.name);
    if (!isAllowed) {
      setError("Job description upload supports PDF, TXT, or MD files.");
      return;
    }
    if (candidate.size > 4 * 1024 * 1024) {
      setError("Job description file must be under 4MB.");
      return;
    }
    setJobFile(candidate);
  };

  const analyze = async () => {
    if (!file) {
      setError("Upload a resume PDF first.");
      return;
    }

    setIsAnalyzing(true);
    setProgress(5);
    setCurrentStepIdx(0);
    setCurrentLogText(scanLogs[0]);
    setError("");

    try {
      const report = await analyzeResume({
        file,
        jobFile,
        jobDescription,
        roastMode: "recruiter",
        onProgress: setProgress
      });
      navigate(`/report/${report.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section className="upload-grid" style={{ minHeight: "500px", fontFamily: "'Poppins', sans-serif" }}>
      {/* Upload Zone Card */}
      <div className="panel upload-panel" style={{ position: "relative", background: "#FFFFFF", borderRadius: "24px", padding: "2rem", boxShadow: "0 8px 30px rgba(0,0,0,0.02)" }}>
        <p className="eyebrow" style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.8rem", color: "#8B5CF6", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          GET STARTED
        </p>
        <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.6rem", fontWeight: 800, color: "#1F2937", margin: "0.2rem 0 0.8rem" }}>
          Upload Resume
        </h2>
        <p style={{ fontSize: "0.9rem", color: "#6B7280", lineHeight: 1.5, margin: "0 0 1.5rem" }}>
          Drag and drop your resume in PDF format. Ghosted will scan achievements and isolate reasons you are getting ignored.
        </p>

        {isAnalyzing ? (
          /* Animated AI Scanner Laser Screen */
          <div
            className="ai-scanner-screen"
            style={{
              height: "240px",
              border: "2px dashed #C4B5FD",
              borderRadius: "16px",
              background: "#F3EEFF",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              overflow: "hidden",
              gap: "0.6rem",
              padding: "1rem"
            }}
          >
            <ScannerAnim size={110} />
            <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 700, color: "#1F2937" }}>
              Scanning: {file?.name.slice(0, 24)}...
            </h3>
            
            <div style={{ color: "#7C3AED", fontWeight: 700, fontSize: "0.8rem", background: "rgba(139,92,246,0.1)", padding: "4px 12px", borderRadius: "30px", animation: "pulseGlow 1.5s infinite" }}>
              {currentLogText}
            </div>

            <div style={{ width: "100%", maxWidth: "240px", marginTop: "4px" }}>
              <div className="progress-track" style={{ height: "6px", background: "rgba(139,92,246,0.15)", borderRadius: "3px" }}>
                <span style={{ width: `${progress}%`, background: "#8B5CF6", transition: "width 0.4s ease" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "#6B7280", marginTop: "4px" }}>
                <span>Scanning Engine</span>
                <strong>{progress}%</strong>
              </div>
            </div>
          </div>
        ) : (
          /* Drag and Drop Zone */
          <div
            className={`dropzone ${dragging ? "dragging" : ""} ${file ? "has-file" : ""}`}
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              selectResume(event.dataTransfer.files[0]);
            }}
            style={{
              transition: "all 0.25s ease",
              minHeight: "220px",
              border: dragging ? "3px dashed #8B5CF6" : "2px dashed #C4B5FD",
              background: dragging ? "#F3EEFF" : "#FAFAFF",
              borderRadius: "16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "2rem",
              cursor: "pointer",
              textAlign: "center"
            }}
            onClick={() => resumeInput.current?.click()}
          >
            <UploadCloud size={40} style={{ color: "#8B5CF6", marginBottom: "0.8rem" }} />
            <strong style={{ fontSize: "1.05rem", color: "#1F2937", display: "block", marginBottom: "0.2rem" }}>
              {file ? file.name : "Drag & Drop Resume"}
            </strong>
            <span style={{ fontSize: "0.82rem", color: "#6B7280" }}>
              {file ? `${(file.size / 1024 / 1024).toFixed(2)}MB ready` : "PDF only, max 6MB"}
            </span>
            <input
              ref={resumeInput}
              type="file"
              accept="application/pdf,.pdf"
              hidden
              onChange={(event) => selectResume(event.target.files?.[0])}
            />
          </div>
        )}

        {file && !isAnalyzing && (
          <button
            className="text-button"
            onClick={(e) => {
              e.stopPropagation();
              setFile(null);
            }}
            style={{ display: "inline-flex", gap: "0.3rem", alignItems: "center", fontSize: "0.8rem", color: "#EF4444", marginTop: "0.8rem", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}
          >
            <X size={14} /> Remove resume
          </button>
        )}

        {/* Optional Job Description */}
        {!isAnalyzing && (
          <div className="jd-box" style={{ marginTop: "1.2rem", borderTop: "1.1px solid #E5E7EB", paddingTop: "1.2rem" }}>
            <h3 style={{ fontSize: "0.9rem", margin: "0 0 2px", fontWeight: 700 }}>Target Job Description (Optional)</h3>
            <p style={{ fontSize: "0.78rem", color: "#6B7280", margin: "0 0 0.6rem" }}>
              Add a target job description to verify missing skills and ATS keywords.
            </p>
            <textarea
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste job posting details here..."
              style={{ minHeight: "60px", padding: "10px", fontSize: "0.85rem", width: "100%", borderRadius: "12px", border: "1.5px solid #E5E7EB", outline: "none", fontFamily: "'Poppins', sans-serif" }}
            />
            <div className="file-row" style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginTop: "0.5rem" }}>
              <button className="button secondary small" onClick={() => jobInput.current?.click()} style={{ padding: "6px 12px", fontSize: "0.8rem", borderRadius: "8px" }}>
                <FileText size={14} /> Upload JD
              </button>
              <input
                ref={jobInput}
                type="file"
                accept="application/pdf,.pdf,text/plain,.txt,.md"
                hidden
                onChange={(event) => selectJobFile(event.target.files?.[0])}
              />
              {jobFile && <span style={{ fontSize: "0.8rem", color: "#8B5CF6", fontWeight: 600 }}>{jobFile.name}</span>}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Choose Feedback Style Panel */}
      <aside className="panel mode-panel" style={{ background: "#FFFFFF", borderRadius: "24px", padding: "2rem", boxShadow: "0 8px 30px rgba(0,0,0,0.02)", display: "flex", flexDirection: "column", gap: "1.5rem", justifyContent: "space-between" }}>
        {isAnalyzing ? (
          /* Live Scanner sequential checklist status */
          <div style={{ display: "grid", gap: "1rem", alignContent: "start", height: "100%" }}>
            <p className="eyebrow" style={{ margin: 0, fontSize: "0.8rem", color: "#8B5CF6", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
              SCANNING CHECKLIST
            </p>
            <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 800, color: "#1F2937" }}>Analyzing sections...</h3>

            <div style={{ display: "grid", gap: "0.7rem", marginTop: "0.4rem" }}>
              {scanSteps.map((step, idx) => {
                const isPassed = currentStepIdx > idx;
                const isActive = currentStepIdx === idx;
                return (
                  <div
                    key={step}
                    style={{
                      display: "flex",
                      gap: "0.6rem",
                      alignItems: "center",
                      fontSize: "0.85rem",
                      color: isPassed ? "#10B981" : isActive ? "#1F2937" : "#9CA3AF",
                      fontWeight: isActive || isPassed ? 700 : 400,
                      opacity: isPassed ? 0.75 : isActive ? 1 : 0.5,
                      transition: "all 0.3s ease"
                    }}
                  >
                    <span style={{ fontSize: "1rem", display: "inline-flex", width: "16px" }}>
                      {isPassed ? "✓" : isActive ? "⚡" : "○"}
                    </span>
                    <span>{step}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Simple submit view */
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: "1.5rem" }}>
            <div>
              <p className="eyebrow" style={{ margin: 0, fontSize: "0.8rem", color: "#8B5CF6", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                READY TO SCAN
              </p>
              <h2 style={{ margin: "0.2rem 0 0.5rem", fontSize: "1.3rem", fontWeight: 800, color: "#1F2937", fontFamily: "'Orbitron', sans-serif" }}>
                Begin Analysis
              </h2>
              <p style={{ fontSize: "0.85rem", color: "#6B7280", margin: 0, lineHeight: 1.5 }}>
                Our AI will review your resume against recruiter standards, identify top problems, and rewrite your achievements for maximum impact.
              </p>
            </div>

            <div style={{ display: "grid", gap: "0.6rem", marginTop: "auto" }}>
              {error && <p className="error-text" style={{ fontSize: "0.8rem", margin: 0, color: "#EF4444" }}>{error}</p>}
              <button
                className="button primary large"
                onClick={() => void analyze()}
                disabled={isAnalyzing || !file}
                style={{
                  width: "100%",
                  display: "flex",
                  gap: "0.4rem",
                  justifyContent: "center",
                  alignItems: "center",
                  background: "#8B5CF6",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "12px",
                  padding: "16px",
                  fontWeight: 700,
                  fontSize: "1rem",
                  cursor: !file ? "not-allowed" : "pointer",
                  opacity: !file ? 0.65 : 1,
                  boxShadow: "0 4px 15px rgba(139,92,246,0.3)"
                }}
              >
                <Sparkles size={18} />
                {isAnalyzing ? "Analyzing Resume..." : "Submit to Ghosted"}
              </button>
            </div>
          </div>
        )}
      </aside>
    </section>
  );
}
