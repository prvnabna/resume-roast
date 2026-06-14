import { useEffect, useState } from "react";
import { TrendingUp, Award } from "lucide-react";

interface PredictorProps {
  current: number;
  potential: number;
}

export function InterviewSpeedometer({ current, potential }: PredictorProps) {
  const [needlePercent, setNeedlePercent] = useState(0);
  const [activeStage, setActiveStage] = useState<"initial" | "current" | "potential">("initial");

  useEffect(() => {
    // Autoplay animation sequence
    const t1 = setTimeout(() => {
      setNeedlePercent(current);
      setActiveStage("current");
    }, 600);

    const t2 = setTimeout(() => {
      setNeedlePercent(potential);
      setActiveStage("potential");
    }, 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [current, potential]);

  // Map 0-100% to -90 to +90 degrees rotation
  const degrees = -90 + (needlePercent / 100) * 180;

  return (
    <div className="panel speedometer-panel" style={{ display: "grid", gap: "1.5rem", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <p className="eyebrow" style={{ display: "inline-flex", gap: "0.25rem", alignItems: "center" }}>
          <TrendingUp size={14} /> Interview Predictor
        </p>
        <h3 style={{ margin: "0.2rem 0 0.5rem", fontSize: "1.3rem" }}>Speedometer Probability Engine</h3>
      </div>

      <div style={{ position: "relative", width: "260px", height: "150px", margin: "0 auto", overflow: "hidden" }}>
        {/* Speedometer Arc SVG */}
        <svg width="260" height="260" style={{ transform: "rotate(0deg)" }}>
          {/* Base track */}
          <path
            d="M 20 130 A 110 110 0 0 1 240 130"
            fill="none"
            stroke="#ece9f3"
            strokeWidth="20"
            strokeLinecap="round"
          />
          {/* Highlight path (Current) */}
          <path
            d="M 20 130 A 110 110 0 0 1 240 130"
            fill="none"
            stroke="url(#speed-gradient)"
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray="345.5"
            strokeDashoffset={345.5 - (345.5 * current) / 100}
            style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.25, 0.8, 0.25, 1)" }}
          />

          <defs>
            <linearGradient id="speed-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c2414b" />
              <stop offset="50%" stopColor="var(--amber)" />
              <stop offset="100%" stopColor="var(--lavender)" />
            </linearGradient>
          </defs>

          {/* Value marker tags on dial */}
          <circle cx={130 + 110 * Math.cos((Math.PI * (180 - (current / 100) * 180)) / 180)} cy={130 - 110 * Math.sin((Math.PI * (180 - (current / 100) * 180)) / 180)} r="6" fill="#fff" stroke="var(--amber)" strokeWidth="3" />
          <circle cx={130 + 110 * Math.cos((Math.PI * (180 - (potential / 100) * 180)) / 180)} cy={130 - 110 * Math.sin((Math.PI * (180 - (potential / 100) * 180)) / 180)} r="6" fill="#fff" stroke="var(--green)" strokeWidth="3" />
        </svg>

        {/* Speedometer Needle */}
        <div
          style={{
            position: "absolute",
            bottom: "0",
            left: "50%",
            width: "6px",
            height: "100px",
            background: "var(--ink)",
            borderRadius: "4px",
            transformOrigin: "50% 100%",
            transform: `translateX(-50%) rotate(${degrees}deg)`,
            transition: "transform 1.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            zIndex: 3
          }}
        >
          {/* Needle tip overlay marker */}
          <div style={{ position: "absolute", top: "0", left: "0", right: "0", height: "16px", background: "var(--lavender)", borderRadius: "4px 4px 0 0" }} />
        </div>

        {/* Center spindle cap */}
        <div
          style={{
            position: "absolute",
            bottom: "-14px",
            left: "50%",
            width: "32px",
            height: "32px",
            background: "#ffffff",
            border: "4px solid var(--ink)",
            borderRadius: "50%",
            transform: "translateX(-50%)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
            zIndex: 4
          }}
        />
      </div>

      {/* Dual readouts layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", textAlign: "center", position: "relative" }}>
        <div
          className={`speed-stat-box ${activeStage === "current" ? "active" : ""}`}
          style={{
            padding: "8px",
            borderRadius: "8px",
            background: activeStage === "current" ? "rgba(199, 122, 16, 0.08)" : "#faf9fc",
            border: activeStage === "current" ? "1px solid rgba(199, 122, 16, 0.25)" : "1px solid #eee",
            transition: "all 0.4s ease"
          }}
        >
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--muted)" }}>Current Probability</span>
          <h4 style={{ margin: "0.2rem 0 0", fontSize: "1.4rem", fontWeight: 800, color: "var(--amber)" }}>{current}%</h4>
        </div>

        <div
          className={`speed-stat-box ${activeStage === "potential" ? "active" : ""}`}
          style={{
            padding: "8px",
            borderRadius: "8px",
            background: activeStage === "potential" ? "rgba(27, 154, 104, 0.08)" : "#faf9fc",
            border: activeStage === "potential" ? "1px solid rgba(27, 154, 104, 0.25)" : "1px solid #eee",
            transition: "all 0.4s ease"
          }}
        >
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--muted)" }}>Potential Lift</span>
          <h4 style={{ margin: "0.2rem 0 0", fontSize: "1.4rem", fontWeight: 800, color: "var(--green)" }}>{potential}%</h4>
        </div>
      </div>

      <div style={{ background: "rgba(128, 87, 245, 0.04)", border: "1px solid rgba(128, 87, 245, 0.08)", padding: "10px 14px", borderRadius: "10px", display: "flex", gap: "0.6rem", alignItems: "flex-start" }}>
        <Award size={18} style={{ color: "var(--lavender)", marginTop: "2px", flexShrink: 0 }} />
        <p style={{ margin: 0, fontSize: "0.82rem", lineHeight: 1.4, color: "var(--muted)" }}>
          Applying edits increases scan matching to reach a **{potential - current}%** lift in interview call-back probability.
        </p>
      </div>
    </div>
  );
}
