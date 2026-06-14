import React, { useRef, useState, useEffect } from "react";
import { Sparkles, HelpCircle } from "lucide-react";

interface GlowUpItem {
  title?: string;
  before?: string;
  after?: string;
}

export function GlowUpSlider({ title = "Achievement Optimization", before = "Original content unavailable.", after = "Optimized content unavailable." }: GlowUpItem) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50); // 0 to 100
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const onTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
      window.addEventListener("touchmove", onTouchMove);
      window.addEventListener("touchend", onMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="glow-slider-card">
      <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--ink)", marginBottom: "0.8rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <Sparkles size={16} style={{ color: "var(--lavender)" }} />
        {title}
      </h4>

      <p style={{ fontSize: "0.82rem", color: "var(--muted)", margin: "0 0 1rem" }}>
        Drag the vertical slider handle left/right to compare the original bullet point with the AI-optimized recruiter achievements.
      </p>

      <div
        ref={containerRef}
        className="glow-slider-container"
        style={{
          position: "relative",
          height: "160px",
          background: "#f4f1fa",
          borderRadius: "12px",
          overflow: "hidden",
          userSelect: "none",
          border: "1px solid rgba(128, 87, 245, 0.15)",
          boxShadow: "inset 0 2px 8px rgba(0,0,0,0.02)"
        }}
      >
        {/* Before Layer (Original) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "1.2rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            background: "#ffffff",
            color: "var(--muted)",
            fontSize: "0.95rem",
            fontStyle: "italic",
            lineHeight: 1.6
          }}
        >
          <span style={{ fontSize: "0.72rem", color: "var(--red)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.4rem", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
            ⚠️ Original (Weak Impact)
          </span>
          <p style={{ margin: 0 }}>"{before}"</p>
        </div>

        {/* After Layer (AI Improved) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "1.2rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            background: "linear-gradient(135deg, #f7f4ff 0%, #ffffff 100%)",
            color: "var(--ink)",
            fontSize: "0.98rem",
            fontWeight: 500,
            lineHeight: 1.6,
            clipPath: `inset(0 0 0 ${sliderPos}%)`
          }}
        >
          <span style={{ fontSize: "0.72rem", color: "var(--green)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.4rem", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
            ✨ Recruiter-Ready AI Achievement
          </span>
          <p style={{ margin: 0, fontWeight: 600 }}>"{after}"</p>
        </div>

        {/* Draggable Divider Line */}
        <div
          className="glow-slider-divider"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${sliderPos}%`,
            width: "2px",
            background: "var(--lavender)",
            cursor: "ew-resize",
            zIndex: 10,
            transform: "translateX(-50%)"
          }}
          onMouseDown={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onTouchStart={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
        >
          {/* Slider Handle Knob */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              background: "white",
              border: "2.5px solid var(--lavender)",
              boxShadow: "0 4px 10px rgba(128, 87, 245, 0.35)",
              transform: "translate(-50%, -50%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.85rem",
              fontWeight: 800,
              color: "var(--lavender)",
              pointerEvents: "none"
            }}
          >
            ⇄
          </div>
        </div>
      </div>
    </div>
  );
}
