import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ReportView } from "../components/ReportView";
import { useAnalysis } from "../contexts/AnalysisContext";
import { MarketingFooter, MarketingNav } from "../components/MarketingChrome";

export function ReportPage() {
  const { id } = useParams();
  const { activeReport, loadReport } = useAnalysis();
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      if (!id) return;
      const report = await loadReport(id);
      setNotFound(!report);
    }
    void load();
  }, [id, loadReport]);

  return (
    <div className="marketing-page">
      <MarketingNav />

      <main className="section" style={{ minHeight: "80vh", paddingTop: "2rem", width: "100%", boxSizing: "border-box" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto 2rem", width: "100%", display: "flex", justifyContent: "flex-start", paddingInline: "1rem" }}>
          <Link to="/" className="button secondary" style={{ display: "inline-flex", gap: "0.5rem", alignItems: "center" }}>
            <ArrowLeft size={16} /> Start Over
          </Link>
        </div>

        {notFound ? (
          <section className="panel empty-state" style={{ maxWidth: "600px", margin: "4rem auto", textAlign: "center" }}>
            <h2>Report not found</h2>
            <p className="muted" style={{ marginBottom: "1.5rem" }}>This report could not be found in your local history.</p>
            <Link to="/" className="button primary">
              Analyze a Resume
            </Link>
          </section>
        ) : !activeReport || activeReport.id !== id ? (
          <section className="panel" style={{ maxWidth: "600px", margin: "4rem auto", textAlign: "center" }}>
            <h2>Loading report...</h2>
          </section>
        ) : (
          <div style={{ maxWidth: "1080px", margin: "0 auto", paddingInline: "1rem" }}>
            <ReportView report={activeReport} />
          </div>
        )}
      </main>

      <MarketingFooter />
    </div>
  );
}

