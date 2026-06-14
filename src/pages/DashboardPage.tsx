import { ArrowUpRight, FileText, History, Sparkles, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { ScoreGauge } from "../components/ScoreGauge";
import { useAnalysis } from "../contexts/AnalysisContext";
import { useAuth } from "../contexts/AuthContext";

export function DashboardPage() {
  const { analyses } = useAnalysis();
  const { user } = useAuth();
  const averageScore = analyses.length
    ? Math.round(analyses.reduce((sum, item) => sum + item.atsScore, 0) / analyses.length)
    : 0;
  const latest = analyses[0];

  return (
    <div className="dashboard-grid">
      <section className="panel dashboard-hero">
        <div>
          <p className="eyebrow">Good to see you, {user?.displayName?.split(" ")[0]}</p>
          <h2>Improve your resume with recruiter-grade AI signals.</h2>
          <p className="muted">Upload a PDF, choose a roast style, add a target job description, and track improvement over time.</p>
          <div className="cta-row">
            <Link className="button primary" to="/app/upload">
              <Sparkles size={18} /> Analyze Resume
            </Link>
            <Link className="button secondary" to="/app/history">
              <History size={18} /> View History
            </Link>
          </div>
        </div>
        <ScoreGauge score={averageScore || 72} label={analyses.length ? "Average ATS" : "Demo Baseline"} />
      </section>

      <section className="stat-row">
        <Stat icon={FileText} label="Total Analyses" value={analyses.length} />
        <Stat icon={Target} label="Average ATS Score" value={averageScore || "--"} />
        <Stat icon={ArrowUpRight} label="Best Score" value={analyses.length ? Math.max(...analyses.map((item) => item.atsScore)) : "--"} />
      </section>

      <section className="grid-two">
        <div className="panel">
          <p className="eyebrow">Latest Report</p>
          {latest ? (
            <div className="latest-report">
              <h3>{latest.fileName}</h3>
              <p>{latest.careerCard.emoji} {latest.careerCard.level}</p>
              <Link to={`/app/report/${latest.id}`} className="button secondary">
                Reopen Report
              </Link>
            </div>
          ) : (
            <div className="empty-state">
              <h3>No analysis yet</h3>
              <p>Your first report will appear here with ATS score, interview probability, and career level.</p>
              <Link to="/app/upload" className="button primary">
                Upload Resume
              </Link>
            </div>
          )}
        </div>
        <div className="panel">
          <p className="eyebrow">Improvement Tracker</p>
          <div className="score-sparkline">
            {(analyses.length ? analyses.slice(0, 8).reverse() : [{ atsScore: 48 }, { atsScore: 62 }, { atsScore: 74 }, { atsScore: 82 }]).map((item, index) => (
              <span key={`${item.atsScore}-${index}`} style={{ height: `${Math.max(18, item.atsScore)}%` }} />
            ))}
          </div>
          <p className="muted">Compare reports in history to show progress from baseline to interview-ready.</p>
        </div>
      </section>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof FileText; label: string; value: string | number }) {
  return (
    <article className="stat-card">
      <Icon size={20} />
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}
