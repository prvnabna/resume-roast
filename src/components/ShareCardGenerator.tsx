import { useRef, useState } from "react";
import { Download, Palette, Smile } from "lucide-react";
import type { AnalysisReport } from "../../shared/analysis";

interface ShareCardProps {
  report: AnalysisReport;
}

type ThemeId = "classic" | "cosmic" | "cyberpunk" | "forest";

interface ThemeConfig {
  id: ThemeId;
  label: string;
  gradient: string;
  canvasBg: string[];
  textColor: string;
  accentColor: string;
}

const themes: ThemeConfig[] = [
  {
    id: "classic",
    label: "Classic Lavender",
    gradient: "linear-gradient(135deg, #ffffff 0%, #f3effd 100%)",
    canvasBg: ["#ffffff", "#f3effd"],
    textColor: "#21162f",
    accentColor: "#8057f5"
  },
  {
    id: "cosmic",
    label: "Cosmic Indigo",
    gradient: "linear-gradient(135deg, #130a24 0%, #2e124d 100%)",
    canvasBg: ["#130a24", "#2e124d"],
    textColor: "#ffffff",
    accentColor: "#a38cf4"
  },
  {
    id: "cyberpunk",
    label: "Cyber Neon",
    gradient: "linear-gradient(135deg, #0d0115 0%, #25022e 100%)",
    canvasBg: ["#0d0115", "#25022e"],
    textColor: "#00f0ff",
    accentColor: "#ff007f"
  },
  {
    id: "forest",
    label: "Emerald Forest",
    gradient: "linear-gradient(135deg, #072217 0%, #0e3b28 100%)",
    canvasBg: ["#072217", "#0e3b28"],
    textColor: "#f4fcf8",
    accentColor: "#d4af37"
  }
];

const emojis = ["🚀", "🔥", "🤡", "😬", "🙂", "🤖", "💼", "💀"];

export function ShareCardGenerator({ report }: ShareCardProps) {
  const [selectedTheme, setSelectedTheme] = useState<ThemeId>("classic");
  const [avatar, setAvatar] = useState(report.careerCard.emoji || "🤖");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeTheme = themes.find((t) => t.id === selectedTheme) || themes[0];

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Dimensions: 1200 x 675 (Perfect Gtihub/Twitter Card ratio)
    canvas.width = 1200;
    canvas.height = 675;

    // Draw background gradient
    const grad = ctx.createLinearGradient(0, 0, 1200, 675);
    grad.addColorStop(0, activeTheme.canvasBg[0]);
    grad.addColorStop(1, activeTheme.canvasBg[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 675);

    // Subtle decorative accents
    ctx.fillStyle = activeTheme.accentColor + "20"; // 12% opacity
    ctx.beginPath();
    ctx.arc(1000, 100, 300, 0, Math.PI * 2);
    ctx.fill();

    // Draw brand mark
    ctx.fillStyle = activeTheme.accentColor;
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("RESUME ROAST AI", 60, 80);

    // Draw file description
    ctx.fillStyle = activeTheme.textColor + "90";
    ctx.font = "500 20px sans-serif";
    ctx.fillText(`Report: ${report.fileName.slice(0, 30)}`, 60, 115);

    // Draw center layout: Large Avatar Emoji
    ctx.font = "140px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(avatar, 600, 200);

    // Draw Rating Level
    ctx.fillStyle = activeTheme.accentColor;
    ctx.font = "900 62px sans-serif";
    ctx.fillText(report.careerCard.level.toUpperCase(), 600, 330);

    // Draw dynamic humorous comment
    ctx.fillStyle = activeTheme.textColor;
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(`"${report.careerCard.message}"`, 600, 400);

    // Draw metrics tags container
    const metricBoxWidth = 260;
    const metricBoxHeight = 110;
    const spacing = 40;

    const drawMetric = (x: number, y: number, label: string, val: string, stroke: string) => {
      ctx.fillStyle = activeTheme.canvasBg[0] === "#ffffff" ? "#fbfaff" : "rgba(255,255,255,0.03)";
      ctx.strokeStyle = stroke + "40";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, metricBoxWidth, metricBoxHeight, 12);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = activeTheme.textColor + "80";
      ctx.font = "bold 16px sans-serif";
      ctx.fillText(label, x + metricBoxWidth / 2, y + 36);

      ctx.fillStyle = stroke;
      ctx.font = "900 36px sans-serif";
      ctx.fillText(val, x + metricBoxWidth / 2, y + 80);
    };

    const startX = 600 - (metricBoxWidth * 3 + spacing * 2) / 2;
    const boxY = 480;

    drawMetric(startX, boxY, "ATS SCORE", `${report.atsScore}/100`, "var(--lavender)");
    drawMetric(startX + metricBoxWidth + spacing, boxY, "INTERVIEW CHANCE", `${report.interviewPrediction.potential}%`, "var(--green)");
    drawMetric(startX + (metricBoxWidth + spacing) * 2, boxY, "ROAST LEVEL", report.roastMode.toUpperCase(), "var(--red)");

    // Convert canvas to image and trigger download
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `resume_roast_card_${report.id.slice(0, 6)}.png`;
    link.href = url;
    link.click();
  };

  return (
    <div className="panel share-generator-panel" style={{ display: "grid", gap: "1.5rem" }}>
      <div>
        <p className="eyebrow" style={{ display: "inline-flex", gap: "0.25rem", alignItems: "center" }}>
          🚀 Shareable Card
        </p>
        <h3 style={{ margin: "0.2rem 0 0.5rem", fontSize: "1.3rem" }}>Share Card Generator</h3>
        <p style={{ fontSize: "0.82rem", color: "var(--muted)", margin: 0 }}>
          Customize your theme, select your signature avatar emoji, and download a gorgeous high-res share card for social media.
        </p>
      </div>

      {/* Real-time Card Preview Box */}
      <div
        style={{
          background: activeTheme.gradient,
          color: activeTheme.textColor,
          borderRadius: "16px",
          padding: "1.8rem",
          textAlign: "center",
          border: `1px solid ${activeTheme.accentColor}30`,
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.04)",
          transition: "all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", fontWeight: 700, opacity: 0.8, marginBottom: "1rem" }}>
          <span style={{ color: activeTheme.accentColor }}>RESUME ROAST AI</span>
          <span>Report: {report.fileName.slice(0, 20)}</span>
        </div>

        <div style={{ fontSize: "5rem", margin: "1rem 0" }}>{avatar}</div>

        <h4 style={{ fontSize: "1.8rem", fontWeight: 900, color: activeTheme.accentColor, margin: "0 0 0.4rem" }}>
          {report.careerCard.level.toUpperCase()}
        </h4>

        <p style={{ fontSize: "1.05rem", fontWeight: 700, margin: "0 0 1.8rem", color: activeTheme.textColor }}>
          "{report.careerCard.message}"
        </p>

        {/* Dynamic mini metrics row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.6rem" }}>
          <div style={{ background: activeTheme.id === "classic" ? "#ffffff" : "rgba(255,255,255,0.04)", border: `1px solid ${activeTheme.accentColor}30`, padding: "8px", borderRadius: "8px" }}>
            <span style={{ fontSize: "0.65rem", display: "block", opacity: 0.7 }}>ATS SCORE</span>
            <strong style={{ fontSize: "1.1rem", color: "var(--lavender)", fontWeight: 800 }}>{report.atsScore}</strong>
          </div>
          <div style={{ background: activeTheme.id === "classic" ? "#ffffff" : "rgba(255,255,255,0.04)", border: `1px solid ${activeTheme.accentColor}30`, padding: "8px", borderRadius: "8px" }}>
            <span style={{ fontSize: "0.65rem", display: "block", opacity: 0.7 }}>INTERVIEW</span>
            <strong style={{ fontSize: "1.1rem", color: "var(--green)", fontWeight: 800 }}>{report.interviewPrediction.potential}%</strong>
          </div>
          <div style={{ background: activeTheme.id === "classic" ? "#ffffff" : "rgba(255,255,255,0.04)", border: `1px solid ${activeTheme.accentColor}30`, padding: "8px", borderRadius: "8px" }}>
            <span style={{ fontSize: "0.65rem", display: "block", opacity: 0.7 }}>ROAST</span>
            <strong style={{ fontSize: "1.1rem", color: "var(--red)", fontWeight: 800 }}>{report.roastMode}</strong>
          </div>
        </div>
      </div>

      {/* Editor Controls */}
      <div style={{ display: "grid", gap: "1rem" }}>
        {/* Theme Picker */}
        <div>
          <label style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)", textTransform: "uppercase", display: "flex", gap: "0.3rem", alignItems: "center", marginBottom: "0.4rem" }}>
            <Palette size={13} /> Card Theme
          </label>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setSelectedTheme(theme.id)}
                className="button secondary"
                style={{
                  padding: "6px 12px",
                  fontSize: "0.82rem",
                  border: selectedTheme === theme.id ? "1px solid var(--lavender)" : "1px solid #ddd",
                  background: selectedTheme === theme.id ? "rgba(128,87,245,0.06)" : "#white",
                  color: selectedTheme === theme.id ? "var(--lavender)" : "var(--ink)",
                  fontWeight: selectedTheme === theme.id ? 800 : 500
                }}
              >
                {theme.label}
              </button>
            ))}
          </div>
        </div>

        {/* Emoji Selector */}
        <div>
          <label style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)", textTransform: "uppercase", display: "flex", gap: "0.3rem", alignItems: "center", marginBottom: "0.4rem" }}>
            <Smile size={13} /> Avatar Emoji
          </label>
          <div style={{ display: "flex", gap: "0.4rem", overflowX: "auto", paddingBottom: "4px" }}>
            {emojis.map((emoji) => (
              <button
                key={emoji}
                onClick={() => setAvatar(emoji)}
                style={{
                  fontSize: "1.5rem",
                  padding: "6px",
                  borderRadius: "8px",
                  background: avatar === emoji ? "rgba(128,87,245,0.08)" : "transparent",
                  border: avatar === emoji ? "1px solid var(--lavender)" : "1px solid transparent",
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button className="button primary large" onClick={handleDownload} style={{ width: "100%" }}>
        <Download size={18} /> Download share card
      </button>

      {/* Hidden processing canvas */}
      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}
