import { useNavigate } from "react-router-dom";
import { ResumeUploader } from "../components/ResumeUploader";
import { MarketingFooter, MarketingNav } from "../components/MarketingChrome";
import { GhostFriendly } from "../components/Illustrations";

export function LandingPage() {
  const navigate = useNavigate();

  const handleScrollToUpload = () => {
    const uploaderEl = document.querySelector(".upload-grid");
    if (uploaderEl) {
      uploaderEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const highlights = [
    { title: "ATS Analysis", desc: "Instantly check structural parsing, header scores, and margin parameters." },
    { title: "Recruiter Review", desc: "Simulate six-second first pass clicks to find out exactly what captures immediate interest." },
    { title: "Resume Glow-Up", desc: "Compare side-by-side text comparisons and optimized quantifiable bullets." }
  ];

  return (
    <div className="marketing-page" style={{ background: "#FAFAFF", fontFamily: "'Poppins', sans-serif", minHeight: "100vh" }}>
      <MarketingNav />

      {/* Hero Section */}
      <section className="hero" id="home" style={{ padding: "3rem 1rem 4rem", position: "relative", overflow: "hidden" }}>
        
        {/* Soft Animated Background Blobs */}
        <div className="aurora-blobs" aria-hidden="true" style={{ pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: "10%",
              left: "5%",
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              background: "rgba(196, 181, 253, 0.25)",
              filter: "blur(50px)",
              animation: "pulseGlow 6s infinite ease-in-out"
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "15%",
              right: "8%",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background: "rgba(139, 92, 246, 0.15)",
              filter: "blur(60px)",
              animation: "pulseGlow 8s infinite ease-in-out"
            }}
          />
        </div>

        <div style={{ maxWidth: "960px", margin: "0 auto", display: "grid", gap: "2.5rem", position: "relative", zIndex: 2 }}>
          
          {/* Main Hero Header Layout */}
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
            <GhostFriendly size={180} />
            
            <h1
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(2rem, 5.5vw, 4rem)",
                fontWeight: 900,
                color: "#1F2937",
                lineHeight: 1.15,
                letterSpacing: "-0.01em",
                maxWidth: "750px",
                margin: "0.5rem 0 0.2rem"
              }}
            >
              Find Out Why Recruiters Ignore Your Resume
            </h1>
            
            <p
              style={{
                fontSize: "clamp(1rem, 2vw, 1.22rem)",
                color: "#6B7280",
                maxWidth: "640px",
                lineHeight: 1.5,
                margin: "0 auto 1.5rem",
                fontWeight: 400
              }}
            >
              Upload your resume and receive ATS analysis, recruiter feedback, resume improvements, and honest AI insights in seconds.
            </p>

            <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <button
                onClick={handleScrollToUpload}
                style={{
                  background: "#8B5CF6",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "14px",
                  padding: "12px 28px",
                  fontWeight: 700,
                  fontSize: "1rem",
                  cursor: "pointer",
                  boxShadow: "0 8px 24px rgba(139,92,246,0.25)",
                  transition: "all 0.2s"
                }}
              >
                Upload Resume
              </button>
            </div>
          </div>

          {/* Embedded Drag & Drop Experience (Top layout for 5-sec understanding!) */}
          <div style={{ width: "100%", marginTop: "1rem" }}>
            <ResumeUploader />
          </div>

          {/* Clean 3-Highlight Block (Instead of large grids) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.5rem",
              marginTop: "3rem",
              borderTop: "1.5px solid #E5E7EB",
              paddingTop: "3rem"
            }}
          >
            {highlights.map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#F3EEFF",
                  border: "1.5px solid #C4B5FD",
                  padding: "1.5rem",
                  borderRadius: "20px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.02)",
                  transition: "all 0.25s"
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "#7C3AED",
                    margin: "0 0 0.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem"
                  }}
                >
                  <span style={{ color: "#10B981" }}>✓</span> {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "#6B7280", lineHeight: 1.45 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
