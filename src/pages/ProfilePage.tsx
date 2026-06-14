import { Award, BarChart3, FileText, Mail, UserRound } from "lucide-react";
import { useAnalysis } from "../contexts/AnalysisContext";
import { useAuth } from "../contexts/AuthContext";

export function ProfilePage() {
  const { user } = useAuth();
  const { analyses } = useAnalysis();
  const averageScore = analyses.length
    ? Math.round(analyses.reduce((sum, report) => sum + report.atsScore, 0) / analyses.length)
    : 0;

  return (
    <div className="profile-page">
      <section className="panel profile-hero">
        <div className="profile-photo">
          {user?.photoURL ? <img src={user.photoURL} alt="" /> : <UserRound size={40} />}
        </div>
        <div>
          <p className="eyebrow">User Profile</p>
          <h2>{user?.displayName}</h2>
          <p>
            <Mail size={16} /> {user?.email}
          </p>
        </div>
      </section>

      <section className="stat-row">
        <article className="stat-card">
          <FileText size={20} />
          <span>Total Analyses</span>
          <strong>{analyses.length}</strong>
        </article>
        <article className="stat-card">
          <BarChart3 size={20} />
          <span>Average ATS Score</span>
          <strong>{averageScore || "--"}</strong>
        </article>
        <article className="stat-card">
          <Award size={20} />
          <span>Best Resume Level</span>
          <strong>{analyses[0]?.careerCard.level || "Baseline"}</strong>
        </article>
      </section>
    </div>
  );
}
