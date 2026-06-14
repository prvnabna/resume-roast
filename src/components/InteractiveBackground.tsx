/**
 * InteractiveBackground.tsx
 *
 * Persistent ambient background used on Landing + Report pages.
 * 5 independent layers:
 *   1. Slow-moving lavender aurora blobs
 *   2. Ghost outline silhouettes drifting across the page
 *   3. Cursor-following lavender glow (desktop only)
 *   4. Floating particle dust
 *   5. Faint AI scan text flashes
 *
 * All animations are CSS-driven for maximum performance (no canvas, no RAF per-frame).
 * Fully pointer-events:none so it never blocks clicks.
 */

import { useEffect, useRef } from "react";

const AI_LABELS = [
  "Analyzing Resume...",
  "Scanning ATS Signals...",
  "Checking Keywords...",
  "Recruiter Review...",
  "Calculating Score...",
  "Reading Achievements...",
  "Detecting Weak Areas...",
];

const KEYFRAMES = `
  @keyframes bgBlobDrift {
    0%, 100% { transform: scale(1)   translate(0,    0);    }
    25%       { transform: scale(1.05) translate(14px, -12px); }
    50%       { transform: scale(0.96) translate(-6px,  18px); }
    75%       { transform: scale(1.03) translate(10px,   6px); }
  }
  @keyframes bgGhostDrift {
    0%   { opacity: 0;    transform: translate(0,   0)   rotate(0deg);   }
    12%  { opacity: 0.14; }
    50%  { opacity: 0.1;  transform: translate(20px, -35px) rotate(4deg);  }
    88%  { opacity: 0.14; }
    100% { opacity: 0;    transform: translate(0,   0)   rotate(0deg);   }
  }
  @keyframes bgParticleDrift {
    0%   { opacity: 0;   transform: translateY(0)    scale(1);   }
    15%  { opacity: 0.8; }
    70%  { opacity: 0.5; }
    100% { opacity: 0;   transform: translateY(-55px) scale(0.7); }
  }
  @keyframes bgScanFlash {
    0%   { opacity: 0;    transform: translateX(-8px); }
    8%   { opacity: 0.22; transform: translateX(0);   }
    24%  { opacity: 0.16; }
    35%  { opacity: 0;    }
    100% { opacity: 0;    }
  }
`;

function CursorGlowLayer() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return;
      ref.current.style.left = `${e.clientX}px`;
      ref.current.style.top  = `${e.clientY}px`;
      ref.current.style.opacity = "1";
    };
    const onLeave = () => { if (ref.current) ref.current.style.opacity = "0"; };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        width: 320,
        height: 320,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 68%)",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0,
        transition: "opacity 0.35s ease",
      }}
    />
  );
}

export function InteractiveBackground() {
  // Ghost outline definitions
  const ghosts = [
    { left: "6%",  top: "12%", size: 52, delay: "0s",   dur: "9s"  },
    { left: "85%", top: "8%",  size: 38, delay: "2s",   dur: "11s" },
    { left: "2%",  top: "60%", size: 30, delay: "1s",   dur: "8s"  },
    { left: "90%", top: "55%", size: 46, delay: "3s",   dur: "10s" },
    { left: "50%", top: "3%",  size: 34, delay: "1.5s", dur: "12s" },
    { left: "22%", top: "78%", size: 40, delay: "4s",   dur: "9s"  },
    { left: "74%", top: "82%", size: 28, delay: "2.5s", dur: "11s" },
    { left: "38%", top: "92%", size: 35, delay: "0.5s", dur: "10s" },
  ];

  // Particle definitions
  const particles = [
    { left: "14%", top: "35%", size: 6, delay: "0s",   dur: "7s",  color: "rgba(139,92,246,0.28)" },
    { left: "76%", top: "28%", size: 4, delay: "1.2s", dur: "8s",  color: "rgba(196,181,253,0.4)"  },
    { left: "32%", top: "65%", size: 5, delay: "0.6s", dur: "9s",  color: "rgba(139,92,246,0.22)"  },
    { left: "88%", top: "42%", size: 3, delay: "2s",   dur: "6s",  color: "rgba(196,181,253,0.45)" },
    { left: "52%", top: "80%", size: 5, delay: "2.5s", dur: "10s", color: "rgba(139,92,246,0.18)"  },
    { left: "18%", top: "52%", size: 4, delay: "0.9s", dur: "8s",  color: "rgba(196,181,253,0.32)" },
    { left: "66%", top: "88%", size: 3, delay: "3s",   dur: "7s",  color: "rgba(139,92,246,0.24)"  },
    { left: "94%", top: "74%", size: 5, delay: "1.5s", dur: "9s",  color: "rgba(196,181,253,0.28)" },
    { left: "44%", top: "16%", size: 4, delay: "3.5s", dur: "8s",  color: "rgba(139,92,246,0.3)"   },
    { left: "8%",  top: "88%", size: 3, delay: "0.3s", dur: "10s", color: "rgba(196,181,253,0.38)" },
  ];

  // AI scan text
  const scans = [
    { left: "4%",  top: "20%", text: AI_LABELS[0], delay: "1s"   },
    { left: "70%", top: "12%", text: AI_LABELS[1], delay: "4s"   },
    { left: "8%",  top: "52%", text: AI_LABELS[2], delay: "7s"   },
    { left: "72%", top: "48%", text: AI_LABELS[3], delay: "2.5s" },
    { left: "35%", top: "87%", text: AI_LABELS[4], delay: "5.5s" },
    { left: "55%", top: "30%", text: AI_LABELS[5], delay: "9s"   },
    { left: "20%", top: "72%", text: AI_LABELS[6], delay: "11s"  },
  ];

  return (
    <>
      <style>{KEYFRAMES}</style>

      {/* Cursor glow — desktop only */}
      <CursorGlowLayer />

      {/* Root wrapper: position fixed, full-screen, behind everything */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        {/* ── Layer 1: Aurora blobs ── */}
        <div style={{
          position: "absolute", top: "-12%", left: "-14%",
          width: "60%", height: "60%", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 70%)",
          filter: "blur(55px)",
          animation: "bgBlobDrift 12s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "-8%", right: "-8%",
          width: "55%", height: "55%", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(196,181,253,0.16) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "bgBlobDrift 15s ease-in-out 2s infinite",
        }} />
        <div style={{
          position: "absolute", top: "30%", right: "18%",
          width: "38%", height: "45%", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.09) 0%, transparent 70%)",
          filter: "blur(45px)",
          animation: "bgBlobDrift 10s ease-in-out 1s infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "18%", left: "12%",
          width: "32%", height: "38%", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.11) 0%, transparent 70%)",
          filter: "blur(50px)",
          animation: "bgBlobDrift 13s ease-in-out 3.5s infinite",
        }} />

        {/* ── Layer 2: Floating ghost outlines ── */}
        {ghosts.map((g, i) => (
          <div
            key={`ghost-${i}`}
            style={{
              position: "absolute",
              left: g.left,
              top: g.top,
              opacity: 0,
              animation: `bgGhostDrift ${g.dur} ease-in-out ${g.delay} infinite`,
            }}
          >
            <svg width={g.size} height={g.size * 1.1} viewBox="0 0 100 110" fill="none">
              <path
                d="M18 50C18 29 35 14 50 14C65 14 82 29 82 50L82 86
                   C82 88.2 80.2 90 78 90C75.8 90 74 88.2 74 86
                   C74 88.2 72.2 90 70 90C67.8 90 66 88.2 66 86
                   C66 88.2 64.2 90 62 90C59.8 90 58 88.2 58 86
                   C58 88.2 56.2 90 54 90C51.8 90 50 88.2 50 86
                   C50 88.2 48.2 90 46 90C43.8 90 42 88.2 42 86
                   C42 88.2 40.2 90 38 90C35.8 90 34 88.2 34 86
                   C34 88.2 32.2 90 30 90C27.8 90 26 88.2 26 86
                   C26 88.2 24.2 90 22 90C19.8 90 18 88.2 18 86Z"
                stroke="#8B5CF6"
                strokeWidth="2.5"
                fill="none"
              />
              <circle cx="40" cy="46" r="5" fill="#8B5CF6" opacity="0.5" />
              <circle cx="60" cy="46" r="5" fill="#8B5CF6" opacity="0.5" />
              <path d="M44 60 Q50 65 56 60" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        ))}

        {/* ── Layer 3: Particles ── */}
        {particles.map((p, i) => (
          <div
            key={`particle-${i}`}
            style={{
              position: "absolute",
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              animation: `bgParticleDrift ${p.dur} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}

        {/* ── Layer 4: AI scan labels ── */}
        {scans.map((s, i) => (
          <div
            key={`scan-${i}`}
            style={{
              position: "absolute",
              left: s.left,
              top: s.top,
              fontSize: "0.62rem",
              fontFamily: "'Orbitron', monospace",
              color: "#8B5CF6",
              opacity: 0,
              letterSpacing: "0.14em",
              whiteSpace: "nowrap",
              animation: `bgScanFlash 6s ease-in-out ${s.delay} infinite`,
            }}
          >
            {s.text}
          </div>
        ))}
      </div>
    </>
  );
}
