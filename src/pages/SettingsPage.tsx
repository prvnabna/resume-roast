import { Bell, Database, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export function SettingsPage() {
  const { isConfigured, user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [geminiTips, setGeminiTips] = useState(true);

  return (
    <div className="settings-page">
      <section className="panel page-heading-panel">
        <div>
          <p className="eyebrow">Settings</p>
          <h2>Workspace preferences</h2>
          <p className="muted">Tune the MVP experience and confirm production integrations.</p>
        </div>
      </section>

      <section className="settings-list">
        <article className="setting-row">
          <Bell size={20} />
          <div>
            <strong>Notifications</strong>
            <p>Show readiness and report completion signals in the header.</p>
          </div>
          <label className="switch">
            <input type="checkbox" checked={notifications} onChange={(event) => setNotifications(event.target.checked)} />
            <span />
          </label>
        </article>
        <article className="setting-row">
          <Sparkles size={20} />
          <div>
            <strong>Gemini-enhanced recommendations</strong>
            <p>Use Gemini when the API key is configured on the backend.</p>
          </div>
          <label className="switch">
            <input type="checkbox" checked={geminiTips} onChange={(event) => setGeminiTips(event.target.checked)} />
            <span />
          </label>
        </article>
        <article className="setting-row">
          <ShieldCheck size={20} />
          <div>
            <strong>Firebase Authentication</strong>
            <p>{isConfigured ? "Configured for Google sign-in." : "Demo mode active until Firebase web config is added."}</p>
          </div>
          <span className={isConfigured ? "status-pill ok" : "status-pill"}>{isConfigured ? "Ready" : "Demo"}</span>
        </article>
        <article className="setting-row">
          <Database size={20} />
          <div>
            <strong>History storage</strong>
            <p>{user?.isDemo ? "Stored in local browser storage for demo review." : "Stored in Firestore under your user profile."}</p>
          </div>
          <span className="status-pill ok">Active</span>
        </article>
      </section>
    </div>
  );
}
