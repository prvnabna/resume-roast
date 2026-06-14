import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { AnalysisReport, RoastMode } from "../../shared/analysis";
import { getAnalysis, listAnalyses, saveAnalysis } from "../lib/historyStore";
import { useAuth } from "./AuthContext";

interface AnalyzeOptions {
  file: File;
  jobFile?: File | null;
  jobDescription?: string;
  roastMode: RoastMode;
  onProgress?: (value: number) => void;
}

interface AnalysisContextValue {
  analyses: AnalysisReport[];
  activeReport: AnalysisReport | null;
  loadingHistory: boolean;
  analyzeResume: (options: AnalyzeOptions) => Promise<AnalysisReport>;
  refreshHistory: () => Promise<void>;
  loadReport: (id: string) => Promise<AnalysisReport | undefined>;
  setActiveReport: (report: AnalysisReport | null) => void;
}

const AnalysisContext = createContext<AnalysisContextValue | undefined>(undefined);

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [analyses, setAnalyses] = useState<AnalysisReport[]>([]);
  const [activeReport, setActiveReport] = useState<AnalysisReport | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const refreshHistory = async () => {
    if (!user) {
      setAnalyses([]);
      return;
    }

    setLoadingHistory(true);
    try {
      setAnalyses(await listAnalyses(user));
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    void refreshHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  const value = useMemo<AnalysisContextValue>(
    () => ({
      analyses,
      activeReport,
      loadingHistory,
      async analyzeResume({ file, jobFile, jobDescription, roastMode, onProgress }) {
        const activeUser = user || { uid: "guest-user", displayName: "Guest Pilot", email: "guest@cvpilot.ai", isDemo: true };
        onProgress?.(12);
        const progressTimer = window.setInterval(() => {
          onProgress?.(Math.min(82, 20 + Math.floor(Math.random() * 55)));
        }, 450);

        try {
          const formData = new FormData();
          formData.append("resume", file);
          if (jobFile) formData.append("jobDescriptionFile", jobFile);
          formData.append("jobDescription", jobDescription || "");
          formData.append("roastMode", roastMode);

          const response = await fetch("/api/analyze", {
            method: "POST",
            body: formData
          });
          const body = await response.json();

          if (!response.ok) {
            throw new Error(body.message || "Resume analysis failed.");
          }

          const report = body.report as AnalysisReport;
          onProgress?.(92);
          await saveAnalysis(activeUser, report);
          setActiveReport(report);
          setAnalyses((current) => [report, ...current.filter((item) => item.id !== report.id)]);
          onProgress?.(100);
          return report;
        } finally {
          window.clearInterval(progressTimer);
        }
      },
      refreshHistory,
      async loadReport(id) {
        if (id === "demo-report") {
          const demoReport: AnalysisReport = {
            id: "demo-report",
            fileName: "Resume_Jane_Doe_Product_Manager.pdf",
            createdAt: new Date().toISOString(),
            source: "gemini-enhanced",
            atsScore: 64,
            roastMode: "brutal",
            checks: {
              contact: { label: "Contact Details", score: 90, status: "pass", detail: "Professional links and email are fully configured.", items: ["LinkedIn", "Professional Email", "Phone"] },
              skills: { label: "Target Skills Match", score: 78, status: "pass", detail: "Spotted key analytical skills, but missing core strategic keywords.", items: ["Agile PM", "SQL & Analytics", "Stakeholder coordination"] },
              experience: { label: "Quantifiable Achievements", score: 48, status: "warning", detail: "Bullet achievements focus on general tasks instead of impact metrics.", items: ["No ARR scope", "Missing percentage metrics", "Generic phrases"] },
              projects: { label: "Project Focus & Depth", score: 55, status: "warning", detail: "Complex tables or dual-column blocks might block scanners.", items: ["Dual columns", "Narrow margins", "Embedded tables"] },
              grammar: { label: "Grammar & Vocabulary", score: 85, status: "pass", detail: "Writing is clean and error-free.", items: ["Active voice", "Proper tenses", "Clear wording"] }
            },
            recruiterSimulation: {
              decision: "Maybe Interview",
              decisionReason: "Core skills are promising, but achievements read like a chore list rather than highlights. Metric-driven bullets will secure the call-back.",
              steps: [
                { label: "👀 Opened Resume", detail: "Recruiter loaded the PDF. Spotting double-column layout...", sentiment: "neutral" },
                { label: "📄 Scanning layout", detail: "Reading column structures and general alignment...", sentiment: "neutral" },
                { label: "📊 ATS Score test", detail: "Checking contact detail completeness and skills match...", sentiment: "neutral" },
                { label: "💼 Projects review", detail: "Checking bullet achievements in first work block...", sentiment: "neutral" },
                { label: "🚩 Red flag detect", detail: "'Responsible for helping team build funnel' has zero impact metrics.", sentiment: "negative" },
                { label: "🤖 Roast generation", detail: "Compiling direct candidate roast remarks...", sentiment: "neutral" }
              ]
            },
            interviewPrediction: {
              current: 35,
              potential: 82,
              drivers: [
                "Re-format dual columns to standard single-column layouts",
                "Convert generic duties to metric-driven bullet points",
                "Inject target Product Manager roadmap keywords"
              ]
            },
            keywordMatch: {
              matchPercentage: 58,
              missingKeywords: ["KPI Design", "Roadmap Planning", "User Personas", "A/B Testing"],
              recommendedKeywords: ["Scrum Master", "Product Lifecycle", "Feature Prioritization"],
              matchedKeywords: ["Agile PM", "SQL & Analytics"]
            },
            roastFeedback: [
              "Your summary lists you as a 'passionate, highly motivated leader'. Tired recruiters read that and fall asleep. Delete the cliches and start with actual product wins.",
              "You list 'helping build new chat support' as an accomplishment. That is nice, but did you build it or just order the pizza for developers? Inject direct technical scope.",
              "Your margins are narrower than a narrow-body jet. Add some whitespace so recruiters don't need a magnifying glass."
            ],
            glowUps: [
              {
                title: "chatbot impact",
                before: "Helped build a new support chatbot to answer user questions.",
                after: "Designed and launched an AI support chatbot using React and Gemini API, resolving 42% of customer queries instantly and saving 15 hours of weekly manual tickets."
              },
              {
                title: "checkout ARR lift",
                before: "Responsible for managing and improving checkout payments flow.",
                after: "Refactored checkout checkout logic to reduce drop-off rate by 18%, driving $24,000 monthly ARR lift in 60 days."
              }
            ],
            careerCard: {
              level: "😬 Improving",
              emoji: "😬",
              atsScore: 64,
              interviewProbability: 82,
              message: "Outstanding core talent, but buried under generic bullet points that read like an instruction manual."
            },
            recommendations: [
              "Change layout format to clean, single-column alignment.",
              "Add at least three measurable ARR percentage metrics in your first job.",
              "Inject 'KPI Design' to secure higher keyword matching."
            ],
            extractedTextPreview: "Jane Doe resume extract PM content..."
          };
          setActiveReport(demoReport);
          return demoReport;
        }

        const activeUser = user || { uid: "guest-user", displayName: "Guest Pilot", email: "guest@cvpilot.ai", isDemo: true };
        const found = analyses.find((item) => item.id === id) || (await getAnalysis(activeUser, id));
        if (found) setActiveReport(found);
        return found;
      },
      setActiveReport
    }),
    [activeReport, analyses, loadingHistory, user]
  );

  return <AnalysisContext.Provider value={value}>{children}</AnalysisContext.Provider>;
}

export function useAnalysis() {
  const context = useContext(AnalysisContext);
  if (!context) throw new Error("useAnalysis must be used inside AnalysisProvider");
  return context;
}

