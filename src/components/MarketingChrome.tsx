import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Logo } from "./Logo";

export function MarketingNav() {
  return (
    <header className="marketing-nav" style={{ justifyContent: "center", borderBottom: "none", background: "transparent" }}>
      <Logo />
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="footer" style={{ gridTemplateColumns: "1fr auto", alignItems: "center", borderTop: "1px solid rgba(230, 221, 245, 0.5)" }}>
      <div>
        <Logo compact />
        <p style={{ fontSize: "0.85rem", marginTop: "0.4rem" }}>AI-powered resume intelligence for ambitious job seekers.</p>
      </div>
      <div className="socials" aria-label="Social links">
        <a href="https://github.com" aria-label="GitHub" target="_blank" rel="noreferrer">
          <Github size={16} />
        </a>
        <a href="https://www.linkedin.com" aria-label="LinkedIn" target="_blank" rel="noreferrer">
          <Linkedin size={16} />
        </a>
        <a href="mailto:support@cvpilot.ai" aria-label="Email">
          <Mail size={16} />
        </a>
      </div>
      <span style={{ gridColumn: "1 / -1", fontSize: "0.8rem", opacity: 0.7 }}>
        Copyright © {new Date().getFullYear()} CVPilot. All rights reserved.
      </span>
    </footer>
  );
}

