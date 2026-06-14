import { useEffect, useRef, useState } from "react";

/* ─── Ghost SVG Component ─────────────────────────────────────────────── */
function GhostIllustration({ size = 180 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* Soft glow halo behind ghost */}
      <ellipse
        cx="100" cy="130" rx="70" ry="60"
        fill="url(#ghostGlow)"
        style={{ filter: "blur(20px)", opacity: 0.55 }}
      />

      {/* Ghost body */}
      <path
        d="M36 100 C36 58 64 28 100 28 C136 28 164 58 164 100 L164 172
           C164 176.4 160.4 180 156 180
           C151.6 180 148 176.4 148 172
           C148 176.4 144.4 180 140 180
           C135.6 180 132 176.4 132 172
           C132 176.4 128.4 180 124 180
           C119.6 180 116 176.4 116 172
           C116 176.4 112.4 180 108 180
           C103.6 180 100 176.4 100 172
           C100 176.4 96.4 180 92 180
           C87.6 180 84 176.4 84 172
           C84 176.4 80.4 180 76 180
           C71.6 180 68 176.4 68 172
           C68 176.4 64.4 180 60 180
           C55.6 180 52 176.4 52 172
           C52 176.4 48.4 180 44 180
           C39.6 180 36 176.4 36 172 Z"
        fill="white"
        stroke="#C4B5FD"
        strokeWidth="5"
        strokeLinejoin="round"
        style={{
          filter: "drop-shadow(0 8px 30px rgba(139,92,246,0.25))"
        }}
      />

      {/* Left eye */}
      <ellipse cx="83" cy="96" rx="10" ry="11" fill="#1F2937" />
      <circle cx="80" cy="92" r="3.5" fill="white" />

      {/* Right eye */}
      <ellipse cx="117" cy="96" rx="10" ry="11" fill="#1F2937" />
      <circle cx="114" cy="92" r="3.5" fill="white" />

      {/* Cute blush cheeks */}
      <ellipse cx="70" cy="110" rx="9" ry="5.5" fill="#F9A8D4" opacity="0.5" />
      <ellipse cx="130" cy="110" rx="9" ry="5.5" fill="#F9A8D4" opacity="0.5" />

      {/* Smile */}
      <path
        d="M92 116 Q100 124 108 116"
        stroke="#1F2937"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Resume paper in right hand */}
      <rect
        x="148" y="100" width="36" height="50"
        rx="4" fill="white"
        stroke="#8B5CF6" strokeWidth="3.5"
      />
      <line x1="156" y1="112" x2="178" y2="112" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" />
      <line x1="156" y1="120" x2="178" y2="120" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" />
      <line x1="156" y1="128" x2="170" y2="128" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" />
      <line x1="156" y1="136" x2="175" y2="136" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" />

      {/* Left hand waving */}
      <path
        d="M36 118 Q20 108 18 122 Q16 136 32 134"
        stroke="#C4B5FD"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />

      <defs>
        <radialGradient id="ghostGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ─── Floating ghost outlines ─────────────────────────────────────────── */
interface FloatingGhostProps {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

function FloatingGhostOutline({ x, y, size, delay, duration }: FloatingGhostProps) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        opacity: 0,
        animation: `ghostDrift ${duration}s ease-in-out ${delay}s infinite`,
        pointerEvents: "none"
      }}
    >
      <svg width={size} height={size * 1.1} viewBox="0 0 100 110" fill="none">
        <path
          d="M18 50 C18 29 35 14 50 14 C65 14 82 29 82 50 L82 86
             C82 88.2 80.2 90 78 90 C75.8 90 74 88.2 74 86
             C74 88.2 72.2 90 70 90 C67.8 90 66 88.2 66 86
             C66 88.2 64.2 90 62 90 C59.8 90 58 88.2 58 86
             C58 88.2 56.2 90 54 90 C51.8 90 50 88.2 50 86
             C50 88.2 48.2 90 46 90 C43.8 90 42 88.2 42 86
             C42 88.2 40.2 90 38 90 C35.8 90 34 88.2 34 86
             C34 88.2 32.2 90 30 90 C27.8 90 26 88.2 26 86
             C26 88.2 24.2 90 22 90 C19.8 90 18 88.2 18 86 Z"
          stroke="#8B5CF6"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="40" cy="46" r="5" fill="#8B5CF6" opacity="0.6" />
        <circle cx="60" cy="46" r="5" fill="#8B5CF6" opacity="0.6" />
      </svg>
    </div>
  );
}

/* ─── Floating Particle ───────────────────────────────────────────────── */
interface ParticleProps {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

function Particle({ x, y, size, delay, duration, color }: ParticleProps) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        animation: `particleFloat ${duration}s ease-in-out ${delay}s infinite`,
        pointerEvents: "none"
      }}
    />
  );
}

/* ─── AI Scan Text Flash ──────────────────────────────────────────────── */
const AI_LABELS = [
  "Analyzing Resume...",
  "Scanning ATS Signals...",
  "Checking Keywords...",
  "Recruiter Review...",
  "Calculating Score...",
];

interface ScanLabelProps {
  x: number;
  y: number;
  text: string;
  delay: number;
}

function ScanLabel({ x, y, text, delay }: ScanLabelProps) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        fontSize: "0.7rem",
        fontFamily: "'Orbitron', monospace",
        color: "#8B5CF6",
        opacity: 0,
        letterSpacing: "0.15em",
        whiteSpace: "nowrap",
        animation: `scanLabelFlash 5s ease-in-out ${delay}s infinite`,
        pointerEvents: "none"
      }}
    >
      {text}
    </div>
  );
}

/* ─── Cursor glow ─────────────────────────────────────────────────────── */
function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.left = `${e.clientX}px`;
        ref.current.style.top = `${e.clientY}px`;
        ref.current.style.opacity = "1";
      }
    };
    const handleLeave = () => {
      if (ref.current) ref.current.style.opacity = "0";
    };
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        width: 280,
        height: 280,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        transition: "opacity 0.3s ease",
        opacity: 0,
        zIndex: 1,
      }}
    />
  );
}

/* ─── Main SplashScreen ───────────────────────────────────────────────── */
export function SplashScreen({ onDismiss }: { onDismiss: () => void }) {
  const [fadeOut, setFadeOut] = useState(false);

  // Auto-dismiss after 2.5s — kick off fade-out 400ms early so it's silky
  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFadeOut(true), 2100);
    const dismissTimer = window.setTimeout(() => onDismiss(), 2500);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(dismissTimer);
    };
  }, [onDismiss]);

  /* ── Deterministic layout seeds so no hydration mismatches ── */
  const floatingGhosts: FloatingGhostProps[] = [
    { x: 8,  y: 15, size: 48, delay: 0,   duration: 8  },
    { x: 82, y: 10, size: 36, delay: 1.5, duration: 10 },
    { x: 4,  y: 65, size: 28, delay: 0.8, duration: 7  },
    { x: 88, y: 60, size: 44, delay: 2.5, duration: 9  },
    { x: 55, y: 5,  size: 32, delay: 1,   duration: 11 },
    { x: 25, y: 80, size: 38, delay: 3,   duration: 8  },
    { x: 72, y: 78, size: 30, delay: 2,   duration: 10 },
  ];

  const particles: ParticleProps[] = [
    { x: 15, y: 30, size: 5, delay: 0,   duration: 6,  color: "rgba(139,92,246,0.25)" },
    { x: 75, y: 25, size: 4, delay: 1,   duration: 7,  color: "rgba(196,181,253,0.35)" },
    { x: 30, y: 70, size: 6, delay: 0.5, duration: 8,  color: "rgba(139,92,246,0.2)"  },
    { x: 85, y: 45, size: 3, delay: 1.5, duration: 5,  color: "rgba(196,181,253,0.4)" },
    { x: 50, y: 85, size: 5, delay: 2,   duration: 9,  color: "rgba(139,92,246,0.15)" },
    { x: 20, y: 50, size: 4, delay: 0.8, duration: 7,  color: "rgba(196,181,253,0.3)" },
    { x: 65, y: 88, size: 3, delay: 2.5, duration: 6,  color: "rgba(139,92,246,0.2)"  },
    { x: 92, y: 80, size: 5, delay: 1.2, duration: 8,  color: "rgba(196,181,253,0.25)"},
    { x: 42, y: 18, size: 4, delay: 3,   duration: 7,  color: "rgba(139,92,246,0.3)"  },
    { x: 10, y: 90, size: 3, delay: 0.3, duration: 9,  color: "rgba(196,181,253,0.35)"},
  ];

  const scanLabels: ScanLabelProps[] = [
    { x: 5,  y: 22, text: AI_LABELS[0], delay: 0.5  },
    { x: 68, y: 14, text: AI_LABELS[1], delay: 2    },
    { x: 10, y: 55, text: AI_LABELS[2], delay: 4    },
    { x: 70, y: 50, text: AI_LABELS[3], delay: 1    },
    { x: 35, y: 88, text: AI_LABELS[4], delay: 3    },
  ];

  return (
    <>
      {/* Injected keyframe styles */}
      <style>{`
        @keyframes ghostFloat {
          0%   { transform: translateY(0px)  rotate(0deg);   }
          33%  { transform: translateY(-18px) rotate(2deg);  }
          66%  { transform: translateY(-10px) rotate(-2deg); }
          100% { transform: translateY(0px)  rotate(0deg);   }
        }
        @keyframes ghostDrift {
          0%   { opacity: 0;    transform: translate(0, 0)     rotate(0deg);   }
          15%  { opacity: 0.18; transform: translate(0, -8px)  rotate(2deg);   }
          50%  { opacity: 0.12; transform: translate(8px, -20px) rotate(-2deg); }
          85%  { opacity: 0.18; transform: translate(-4px, -10px) rotate(1deg);}
          100% { opacity: 0;    transform: translate(0, 0)     rotate(0deg);   }
        }
        @keyframes particleFloat {
          0%   { transform: translateY(0)    scale(1);    opacity: 0;    }
          20%  { opacity: 1; }
          50%  { transform: translateY(-30px) scale(1.2); opacity: 0.8;  }
          80%  { opacity: 0.6; }
          100% { transform: translateY(-60px) scale(0.8); opacity: 0;    }
        }
        @keyframes scanLabelFlash {
          0%   { opacity: 0;    transform: translateX(-6px); }
          8%   { opacity: 0.25; transform: translateX(0);    }
          20%  { opacity: 0.18; }
          28%  { opacity: 0;    }
          100% { opacity: 0;    }
        }
        @keyframes blobPulse {
          0%, 100% { transform: scale(1) translate(0, 0); }
          33%       { transform: scale(1.06) translate(12px, -10px); }
          66%       { transform: scale(0.95) translate(-8px, 14px); }
        }
        @keyframes splashContentIn {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.08); }
        }
      `}</style>

      {/* ── Outer wrapper ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          overflow: "hidden",
          transition: "opacity 0.45s ease, transform 0.45s ease",
          opacity: fadeOut ? 0 : 1,
          transform: fadeOut ? "scale(1.02)" : "scale(1)",
          background: "#FAFAFF",
        }}
      >
        <CursorGlow />

        {/* ── Layer 1: Lavender aurora blobs ── */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{
            position: "absolute", top: "-10%", left: "-10%",
            width: "55%", height: "55%", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)",
            filter: "blur(40px)",
            animation: "blobPulse 10s ease-in-out infinite",
          }} />
          <div style={{
            position: "absolute", bottom: "-5%", right: "-5%",
            width: "50%", height: "50%", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(196,181,253,0.2) 0%, transparent 70%)",
            filter: "blur(50px)",
            animation: "blobPulse 13s ease-in-out 2s infinite",
          }} />
          <div style={{
            position: "absolute", top: "35%", right: "20%",
            width: "35%", height: "40%", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
            filter: "blur(35px)",
            animation: "blobPulse 9s ease-in-out 1s infinite",
          }} />
          <div style={{
            position: "absolute", bottom: "20%", left: "15%",
            width: "30%", height: "35%", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.13) 0%, transparent 70%)",
            filter: "blur(45px)",
            animation: "blobPulse 11s ease-in-out 3s infinite",
          }} />
        </div>

        {/* ── Layer 2: Floating ghost outlines ── */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {floatingGhosts.map((g, i) => (
            <FloatingGhostOutline key={i} {...g} />
          ))}
        </div>

        {/* ── Layer 3: Particles ── */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {particles.map((p, i) => (
            <Particle key={i} {...p} />
          ))}
        </div>

        {/* ── Layer 4: AI scan labels (very faint) ── */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {scanLabels.map((s, i) => (
            <ScanLabel key={i} {...s} />
          ))}
        </div>

        {/* ── Layer 5: Main content ── */}
        <div
          style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            gap: "1.5rem",
            animation: "splashContentIn 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s both",
          }}
        >
          {/* Ghost + lavender glow ring */}
          <div style={{ position: "relative", display: "inline-flex" }}>
            {/* Outer glow ring */}
            <div style={{
              position: "absolute",
              inset: "-24px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)",
              animation: "glowPulse 3s ease-in-out infinite",
            }} />
            {/* Mid glow ring */}
            <div style={{
              position: "absolute",
              inset: "-10px",
              borderRadius: "50%",
              border: "1.5px solid rgba(196,181,253,0.3)",
              animation: "glowPulse 3s ease-in-out 0.5s infinite",
            }} />
            {/* Floating ghost */}
            <div style={{ animation: "ghostFloat 4s ease-in-out infinite" }}>
              <GhostIllustration size={200} />
            </div>
          </div>

          {/* Wordmark */}
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}>
            <h1 style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(2.8rem, 7vw, 4.2rem)",
              fontWeight: 900,
              margin: 0,
              letterSpacing: "0.08em",
              color: "#1F2937",
            }}>
              Ghosted
            </h1>
            <p style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
              color: "#6B7280",
              fontWeight: 500,
              margin: 0,
              letterSpacing: "0.01em",
              maxWidth: "360px",
              lineHeight: 1.45,
            }}>
              Find out why recruiters ghost you.
            </p>
          </div>

          {/* Progress dots */}
          <div style={{ display: "flex", gap: "6px", marginTop: "1rem" }}>
            {[0, 1, 2].map(i => (
              <div
                key={i}
                style={{
                  width: 7, height: 7,
                  borderRadius: "50%",
                  background: "#8B5CF6",
                  animation: `glowPulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                  opacity: 0.7,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
