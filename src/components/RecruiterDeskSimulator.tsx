import { useEffect, useState } from "react";
import { Clock, Play, UserCheck, AlertOctagon, HeartCrack, Volume2 } from "lucide-react";
import type { RecruiterSimulation } from "../../shared/analysis";

interface SimulatorProps {
  simulation: RecruiterSimulation;
}

export function RecruiterDeskSimulator({ simulation }: SimulatorProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(6.0);
  const [revealedSteps, setRevealedSteps] = useState<number[]>([]);
  const [decisionStamped, setDecisionStamped] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    // Timer countdown
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          clearInterval(timer);
          setDecisionStamped(true);
          return 0;
        }
        return Number((prev - 0.1).toFixed(1));
      });
    }, 100);

    // Stagger step reveals based on time
    const timeouts = simulation.steps.map((_, index) => {
      // spread 5 steps across 5.5 seconds
      const delay = index * 1100 + 400;
      return setTimeout(() => {
        setRevealedSteps((prev) => [...prev, index]);
      }, delay);
    });

    return () => {
      clearInterval(timer);
      timeouts.forEach(clearTimeout);
    };
  }, [isPlaying, simulation.steps]);

  const handleStart = () => {
    setIsPlaying(true);
    setTimeLeft(6.0);
    setRevealedSteps([]);
    setDecisionStamped(false);
  };

  return (
    <div className="panel recruiter-desk-panel" style={{ background: "#ffffff", border: "1px solid rgba(128, 87, 245, 0.15)", borderRadius: "16px", padding: "1.5rem", boxShadow: "0 10px 30px rgba(0,0,0,0.04)", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
        <div>
          <p className="eyebrow" style={{ display: "inline-flex", gap: "0.25rem", alignItems: "center" }}>
            <Clock size={14} /> Desk Simulator
          </p>
          <h3 style={{ margin: "0.2rem 0 0", fontSize: "1.3rem" }}>Live Recruiter Scan Experience</h3>
        </div>

        {!isPlaying ? (
          <button className="button primary small" style={{ display: "inline-flex", gap: "0.4rem", alignItems: "center" }} onClick={handleStart}>
            <Play size={14} /> Start 6s Scan
          </button>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              background: timeLeft > 0 ? "rgba(128, 87, 245, 0.08)" : "rgba(27, 154, 104, 0.08)",
              border: timeLeft > 0 ? "1px solid rgba(128, 87, 245, 0.2)" : "1px solid rgba(27, 154, 104, 0.2)",
              padding: "6px 14px",
              borderRadius: "30px",
              fontSize: "0.9rem",
              fontWeight: 800,
              color: timeLeft > 0 ? "var(--lavender)" : "var(--green)",
              transition: "all 0.3s ease"
            }}
          >
            ⏱️ {timeLeft}s Left
          </div>
        )}
      </div>

      {!isPlaying ? (
        <div style={{ textAlign: "center", padding: "3rem 1rem", border: "2px dashed rgba(128, 87, 245, 0.15)", borderRadius: "12px", background: "#fbfaff" }}>
          <p style={{ margin: "0 0 1rem", color: "var(--muted)", fontSize: "0.95rem" }}>
            Ready to simulate the crucial six-second first pass review of your resume?
          </p>
          <button className="button primary large" onClick={handleStart} style={{ margin: "0 auto" }}>
            Simulate Scan
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "1.2rem", position: "relative" }}>
          {/* Reaction Cards Step-by-Step */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", minHeight: "220px" }}>
            {simulation.steps.map((step, index) => {
              const isShown = revealedSteps.includes(index);
              if (!isShown) return null;

              const isNeg = step.sentiment === "negative";
              const isPos = step.sentiment === "positive";

              return (
                <div
                  key={step.label}
                  className="reaction-card"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "auto 1fr",
                    gap: "0.8rem",
                    alignItems: "center",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    background: isNeg ? "rgba(194, 65, 75, 0.04)" : isPos ? "rgba(27, 154, 104, 0.04)" : "rgba(128, 87, 245, 0.04)",
                    border: isNeg ? "1px solid rgba(194, 65, 75, 0.12)" : isPos ? "1px solid rgba(27, 154, 104, 0.12)" : "1px solid rgba(128, 87, 245, 0.12)",
                    animation: "slideInLeft 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
                  }}
                >
                  <div
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      background: isNeg ? "var(--red)" : isPos ? "var(--green)" : "var(--lavender)",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.95rem"
                    }}
                  >
                    {isNeg ? "🚩" : isPos ? "✓" : "👁️"}
                  </div>
                  <div>
                    <h5 style={{ margin: 0, fontSize: "0.85rem", fontWeight: 800, color: "var(--ink)" }}>{step.label}</h5>
                    <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.3 }}>{step.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stamped Final Decision reveal */}
          {decisionStamped && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(255, 255, 255, 0.95)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                borderRadius: "12px",
                animation: "scaleIn 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
              }}
            >
              {/* Recruiter Stamp Effect */}
              <div
                style={{
                  border: `4px double ${simulation.decision === "Rejected" ? "var(--red)" : "var(--green)"}`,
                  color: simulation.decision === "Rejected" ? "var(--red)" : "var(--green)",
                  padding: "8px 24px",
                  borderRadius: "8px",
                  textTransform: "uppercase",
                  fontSize: "1.6rem",
                  fontWeight: 900,
                  transform: "rotate(-12deg) scale(1.15)",
                  letterSpacing: "0.08em",
                  boxShadow: "0 0 15px rgba(0,0,0,0.04)",
                  animation: "stampSlam 0.2s ease-in",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  marginBottom: "1rem"
                }}
              >
                {simulation.decision === "Rejected" ? <HeartCrack size={26} /> : <UserCheck size={26} />}
                {simulation.decision}
              </div>

              <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--muted)", textAlign: "center", maxWidth: "280px", margin: "0 auto 1.2rem", lineHeight: 1.4 }}>
                "{simulation.decisionReason}"
              </p>

              <button className="button secondary small" onClick={handleStart}>
                Replay Simulator
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
