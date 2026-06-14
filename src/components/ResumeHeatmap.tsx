import { useEffect, useState } from "react";
import { Eye, ShieldAlert } from "lucide-react";

export function ResumeHeatmap() {
  const [activeSegment, setActiveSegment] = useState<string | null>(null);
  const [scanPos, setScanPos] = useState({ x: 45, y: 15 });

  useEffect(() => {
    // Animate a simulated eye-tracking gaze scanning down the heatmap sheet
    const points = [
      { x: 25, y: 15 }, { x: 75, y: 15 },
      { x: 30, y: 35 }, { x: 65, y: 42 },
      { x: 20, y: 62 }, { x: 80, y: 62 },
      { x: 45, y: 88 }
    ];
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % points.length;
      setScanPos(points[idx]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const segments = [
    {
      id: "header",
      title: "Contact Info & Metadata",
      status: "scanned",
      color: "rgba(27, 154, 104, 0.15)",
      borderColor: "var(--green)",
      tip: "Contact checks passed. Essential links are highly visible.",
      top: "8%", height: "14%"
    },
    {
      id: "summary",
      title: "Career Summary",
      status: "ignored",
      color: "rgba(194, 65, 75, 0.15)",
      borderColor: "var(--red)",
      tip: "Recruiters skip generic summaries. Replaced in glow-up.",
      top: "24%", height: "15%"
    },
    {
      id: "experience1",
      title: "First Employment Achievement",
      status: "scanned",
      color: "rgba(27, 154, 104, 0.15)",
      borderColor: "var(--green)",
      tip: "Strong metrics (e.g. 15% increase) instantly capture attention.",
      top: "41%", height: "16%"
    },
    {
      id: "experience2",
      title: "Second Employment Paragraph",
      status: "ignored",
      color: "rgba(194, 65, 75, 0.15)",
      borderColor: "var(--red)",
      tip: "Passive sentences like 'Responsible for helping...' get bypassed.",
      top: "59%", height: "14%"
    },
    {
      id: "skills",
      title: "Technical Skills Matrix",
      status: "average",
      color: "rgba(199, 122, 16, 0.12)",
      borderColor: "var(--amber)",
      tip: "Scanning spots keywords, but dense layouts reduce cognitive readability.",
      top: "76%", height: "16%"
    }
  ];

  return (
    <div className="panel heatmap-panel">
      <p className="eyebrow" style={{ display: "inline-flex", gap: "0.25rem", alignItems: "center" }}>
        <Eye size={14} /> Resume Heatmap
      </p>
      <h3 style={{ margin: "0.2rem 0 0.8rem", fontSize: "1.3rem" }}>Recruiter Attention Scan</h3>
      <p style={{ fontSize: "0.82rem", color: "var(--muted)", margin: "0 0 1.2rem" }}>
        Hover over highlighted blocks to see exactly where recruiters focused, what they ignored, and what triggered red flags.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "1.2rem", alignItems: "center" }}>
        {/* Heatmap Sheet Representation */}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "200px",
            height: "280px",
            background: "#ffffff",
            borderRadius: "8px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
            border: "1px solid rgba(128, 87, 245, 0.1)",
            margin: "0 auto",
            overflow: "hidden"
          }}
        >
          {/* Simulated content blocks */}
          <div style={{ padding: "12px", display: "grid", gap: "8px", height: "100%", alignContent: "start", opacity: 0.25 }}>
            <div style={{ height: "12px", background: "var(--ink)", width: "60%", borderRadius: "2px" }} />
            <div style={{ height: "6px", background: "var(--ink)", width: "90%", borderRadius: "1px" }} />
            <div style={{ height: "6px", background: "var(--ink)", width: "75%", borderRadius: "1px", marginBottom: "8px" }} />

            <div style={{ height: "8px", background: "var(--ink)", width: "35%", borderRadius: "2px" }} />
            <div style={{ height: "6px", background: "var(--ink)", width: "88%", borderRadius: "1px" }} />
            <div style={{ height: "6px", background: "var(--ink)", width: "80%", borderRadius: "1px", marginBottom: "8px" }} />

            <div style={{ height: "8px", background: "var(--ink)", width: "45%", borderRadius: "2px" }} />
            <div style={{ height: "6px", background: "var(--ink)", width: "92%", borderRadius: "1px" }} />
            <div style={{ height: "6px", background: "var(--ink)", width: "85%", borderRadius: "1px" }} />
            <div style={{ height: "6px", background: "var(--ink)", width: "90%", borderRadius: "1px", marginBottom: "8px" }} />

            <div style={{ height: "8px", background: "var(--ink)", width: "25%", borderRadius: "2px" }} />
            <div style={{ height: "6px", background: "var(--ink)", width: "70%", borderRadius: "1px" }} />
          </div>

          {/* Interactive Colored Overlay Masks */}
          {segments.map((seg) => (
            <div
              key={seg.id}
              style={{
                position: "absolute",
                left: "4%",
                right: "4%",
                top: seg.top,
                height: seg.height,
                background: activeSegment === seg.id ? seg.color.replace("0.1", "0.22") : seg.color,
                border: activeSegment === seg.id ? `2px solid ${seg.borderColor}` : `1px dashed ${seg.borderColor}`,
                borderRadius: "4px",
                cursor: "pointer",
                transition: "all 0.25s ease",
                zIndex: 2
              }}
              onMouseEnter={() => setActiveSegment(seg.id)}
              onMouseLeave={() => setActiveSegment(null)}
            />
          ))}

          {/* Floating eye gaze tracker indicator spot */}
          <div
            style={{
              position: "absolute",
              left: `${scanPos.x}%`,
              top: `${scanPos.y}%`,
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              background: "rgba(128, 87, 245, 0.15)",
              border: "2px solid var(--lavender)",
              boxShadow: "0 0 10px rgba(128,87,245,0.4)",
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
              transition: "left 1.2s cubic-bezier(0.25, 0.8, 0.25, 1), top 1.2s cubic-bezier(0.25, 0.8, 0.25, 1)",
              zIndex: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--lavender)" }} />
          </div>
        </div>

        {/* Dynamic Tooltip Explanation Block */}
        <div style={{ minHeight: "120px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          {activeSegment ? (
            <div
              style={{
                background: "rgba(128, 87, 245, 0.04)",
                border: "1px solid rgba(128, 87, 245, 0.1)",
                padding: "12px",
                borderRadius: "10px",
                animation: "fadeIn 0.2s ease"
              }}
            >
              <h4 style={{ margin: "0 0 4px", fontSize: "0.95rem", fontWeight: 800, color: "var(--ink)" }}>
                {segments.find((s) => s.id === activeSegment)?.title}
              </h4>
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color:
                    segments.find((s) => s.id === activeSegment)?.status === "scanned"
                      ? "var(--green)"
                      : segments.find((s) => s.id === activeSegment)?.status === "average"
                      ? "var(--amber)"
                      : "var(--red)"
                }}
              >
                {segments.find((s) => s.id === activeSegment)?.status === "scanned"
                  ? "✓ Focused (High Recruiter Attention)"
                  : segments.find((s) => s.id === activeSegment)?.status === "average"
                  ? "⚡ Scanned briefly"
                  : "✗ Ignored / Bypassed"}
              </span>
              <p style={{ margin: "6px 0 0", fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.4 }}>
                {segments.find((s) => s.id === activeSegment)?.tip}
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", color: "var(--muted)" }}>
              <ShieldAlert size={16} />
              <span style={{ fontSize: "0.85rem" }}>Hover highlighted blocks to explore.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
