import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

const T = "Privacy Policy — Little Pages";
const D = "How Little Pages collects, uses and protects the details you share when requesting the free journal or a consultation.";
export const Route = createFileRoute("/privacy")({
  component: () => (
    <LegalPage title="Privacy Policy">
      <p>Your privacy matters to us. This page explains what we collect and why.</p>
      <h2>What we collect</h2>
      <p>When you request the free journal, we collect your name, email address and, if you choose, your phone number and what brings you here. When you request a consultation, we collect your name, phone number, email address and the topic you'd like to discuss.</p>
      <h2>What we never collect</h2>
      <p>We never ask for or store your journal entries. Your journal stays on your own device or storage platform.</p>
      <h2>How we use it</h2>
      <p>We use your details only to deliver the journal, respond to your consultation request and — only if you opted in — send occasional journaling tips. You can unsubscribe at any time.</p>
      <h2>How we protect it</h2>
      <p>Submissions are stored securely and are not publicly accessible. We do not sell your information.</p>
      <h2>Your choices</h2>
      <p>You can ask us to access, correct or delete your details at any time by contacting us.</p>
    </LegalPage>
  ),
  head: () => ({
    meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "article" }, { property: "og:url", content: "/privacy" }, { name: "twitter:card", content: "summary" }],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
});
