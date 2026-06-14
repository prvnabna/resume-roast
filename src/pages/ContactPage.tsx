import { HelpCircle, Mail, MessageCircle, Send, ShieldQuestion } from "lucide-react";
import { useState } from "react";
import { MarketingFooter, MarketingNav } from "../components/MarketingChrome";

const faqs = [
  {
    question: "Does CVPilot replace a human resume coach?",
    answer: "No. It gives fast, structured signals so humans can focus on judgment, positioning, and storytelling."
  },
  {
    question: "Can I use CVPilot without Firebase keys?",
    answer: "Yes. Demo mode uses local storage. Add Firebase config to enable real Google sign-in and Firestore history."
  },
  {
    question: "Does Gemini see my resume?",
    answer: "Only when GEMINI_API_KEY is configured on the backend. Otherwise CVPilot uses the local deterministic analysis engine."
  }
];

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="marketing-page">
      <MarketingNav />
      <main className="contact-page">
        <section className="section-heading contact-heading">
          <p className="eyebrow">Contact</p>
          <h1>Support for sharper applications.</h1>
          <p>Questions, feedback, university pilots, and partnership requests all land here.</p>
        </section>

        <section className="contact-grid">
          <form
            className="contact-form"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <label>
              Name
              <input required name="name" placeholder="Your name" />
            </label>
            <label>
              Email
              <input required name="email" type="email" placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea required name="message" placeholder="How can CVPilot help?" />
            </label>
            <button className="button primary" type="submit">
              <Send size={17} /> Send Message
            </button>
            {sent && <p className="success-text">Message queued. The MVP form is ready for your backend email provider.</p>}
          </form>

          <aside className="support-panel">
            <div>
              <MessageCircle size={22} />
              <h3>Support Section</h3>
              <p>Email support@cvpilot.ai for onboarding, API setup, or student cohort pilots.</p>
            </div>
            <div>
              <Mail size={22} />
              <h3>Response Time</h3>
              <p>Most support requests receive a reply within one business day.</p>
            </div>
          </aside>
        </section>

        <section className="faq-section">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>What teams usually ask before launch</h2>
          </div>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <article key={faq.question}>
                {index === 0 ? <HelpCircle size={20} /> : index === 1 ? <ShieldQuestion size={20} /> : <Mail size={20} />}
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
