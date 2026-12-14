import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

const T = "Terms & Conditions — Little Pages";
const D = "The terms for using the Little Pages website, free digital journal and introductory consultations.";
export const Route = createFileRoute("/terms")({
  component: () => (
    <LegalPage title="Terms & Conditions">
      <p>By using this website you agree to these terms.</p>
      <h2>The free journal</h2>
      <p>The Daily Digital Journal is offered free for your personal, non-commercial use. Please don't resell or redistribute it.</p>
      <h2>Consultations</h2>
      <p>Our free introductory consultation is a friendly conversation about journaling goals and resources. It is not therapy, medical advice or professional mental-health treatment, and there is no obligation to purchase anything. A request is not a confirmed booking until we confirm a time with you.</p>
      <h2>Content</h2>
      <p>All text, design and images on this site belong to Little Pages unless stated otherwise.</p>
      <h2>Changes</h2>
      <p>We may update these terms from time to time. The latest version will always be on this page.</p>
    </LegalPage>
  ),
  head: () => ({
    meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "article" }, { property: "og:url", content: "/terms" }, { name: "twitter:card", content: "summary" }],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
});
