import { BarChart3, CalendarDays, GitCompare, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { AnalysisReport } from "../../shared/analysis";
import { useAnalysis } from "../contexts/AnalysisContext";

export function HistoryPage() {
  const { analyses, loadingHistory, refreshHistory } = useAnalysis();
  const [selected, setSelected] = useState<string[]>([]);
  const compareReports = selected.map((id) => analyses.find((report) => report.id === id)).filter(Boolean) as AnalysisReport[];

  const toggle = (id: string) => {
    setSelected((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      return [id, ...current].slice(0, 2);
    });
  };

  return (
    <div className="history-page">
      <section className="panel page-heading-panel">
        <div>
          <p className="eyebrow">Analysis History</p>
          <h2>Reopen, compare, and track improvement.</h2>
          <p className="muted">Stored reports show how your ATS score, interview probability, and resume level change over time.</p>
        </div>
        <button className="button secondary" onClick={() => void refreshHistory()}>
          <RotateCcw size={17} /> Refresh
        </button>
      </section>

      {compareReports.length === 2 && (
        <section className="panel compare-panel">
          <p className="eyebrow">Compare Reports</p>
          <div className="compare-grid">
            {compareReports.map((report) => (
              <article key={report.id}>
                <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                <strong>{report.atsScore}/100</strong>
                <p>{report.careerCard.emoji} {report.careerCard.level}</p>
              </article>
            ))}
            <div className="delta-card">
              <GitCompare size={20} />
              <strong>{compareReports[0].atsScore - compareReports[1].atsScore >= 0 ? "+" : ""}{compareReports[0].atsScore - compareReports[1].atsScore}</strong>
              <span>ATS score delta</span>
            </div>
          </div>
        </section>
      )}

      <section className="history-list">
        {loadingHistory && <div className="panel">Loading reports...</div>}
        {!loadingHistory && !analyses.length && (
          <div className="panel empty-state">
            <h3>No saved analyses yet</h3>
            <p>Upload a resume to create your first baseline report.</p>
            <Link className="button primary" to="/app/upload">
              Analyze Resume
            </Link>
          </div>
        )}
        {analyses.map((report) => (
          <article className="history-item" key={report.id}>
            <label className="compare-check">
              <input type="checkbox" checked={selected.includes(report.id)} onChange={() => toggle(report.id)} />
              Compare
            </label>
            <div>
              <h3>{report.fileName}</h3>
              <p>
                <CalendarDays size={15} /> {new Date(report.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="history-metric">
              <BarChart3 size={18} />
              <strong>{report.atsScore}</strong>
              <span>ATS</span>
            </div>
            <div className="history-metric">
              <strong>{report.interviewPrediction.current}%</strong>
              <span>Interview</span>
            </div>
            <Link className="button secondary" to={`/app/report/${report.id}`}>
              Reopen Report
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
