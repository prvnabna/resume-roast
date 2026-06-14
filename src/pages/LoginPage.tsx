import { ArrowRight, ShieldCheck } from "lucide-react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Logo } from "../components/Logo";
import { useAuth } from "../contexts/AuthContext";

export function LoginPage() {
  const { user, signInWithGoogle, continueInDemo, isConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location })?.from?.pathname || "/app/dashboard";

  useEffect(() => {
    if (user) navigate(from, { replace: true });
  }, [from, navigate, user]);

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Logo />
        <div>
          <p className="eyebrow">Welcome back</p>
          <h1>Navigate Your Career with AI</h1>
          <p>Sign in to save reports, compare progress, and keep your resume intelligence history in one workspace.</p>
        </div>

        <button className="google-button" onClick={() => void signInWithGoogle()}>
          <span className="google-mark">G</span>
          Continue with Google
          <ArrowRight size={17} />
        </button>

        {!isConfigured && (
          <button className="button secondary" onClick={continueInDemo}>
            Continue in Demo Mode
          </button>
        )}

        <div className="auth-note">
          <ShieldCheck size={18} />
          <span>Firebase Authentication keeps users signed in with local persistence.</span>
        </div>
      </section>
    </main>
  );
}
