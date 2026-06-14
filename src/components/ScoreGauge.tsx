import { useEffect, useState } from "react";

export function ScoreGauge({ score, label = "ATS SCORE" }: { score: number; label?: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setVal(score), 300);
    return () => clearTimeout(t);
  }, [score]);

  // SVG parameters
  const size = 160;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (val / 100) * circumference;

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        fontFamily: "'Poppins', sans-serif"
      }}
      aria-label={`${label}: ${score}`}
    >
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          {/* Base track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#F3EEFF"
            strokeWidth={strokeWidth}
          />
          {/* Active progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#gaugeGrad)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(0.25, 0.8, 0.25, 1)" }}
          />
          <defs>
            <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C4B5FD" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center Readout */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Orbitron', sans-serif"
          }}
        >
          <strong style={{ fontSize: "2.4rem", fontWeight: 900, color: "#1F2937", lineHeight: 1 }}>
            {score}
          </strong>
          <span style={{ fontSize: "0.8rem", color: "#6B7280", fontWeight: 700, letterSpacing: "0.05em", marginTop: "2px" }}>
            / 100
          </span>
        </div>
      </div>
      <p style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.85rem", fontWeight: 800, color: "#8B5CF6", marginTop: "1rem", letterSpacing: "0.08em" }}>
        {label}
      </p>
    </div>
  );
}
