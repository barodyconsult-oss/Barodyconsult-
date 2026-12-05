import type { Metadata } from "next";
import { ServiceSubpage } from "@/components/ServiceSubpage";

export const metadata: Metadata = {
  title: "AI Business Automation & Consulting in Lagos",
  description:
    "Practical AI workflow automation, custom customer support assistants, and executive AI training in Lagos by Barody Consult.",
  alternates: { canonical: "https://barody.com.ng/ai-automation-consulting" },
};

export default function AiAutomationPage() {
  return (
    <ServiceSubpage
      config={{
        slug: "ai-automation-consulting",
        serviceName: "AI Support & Business Automation",
        startingPrice: 150000,
        h1Main: "Practical AI Support &",
        h1Gold: "Business Automation",
        subtitle:
          "We help Nigerian businesses and leadership teams eliminate repetitive manual bottlenecks using custom AI assistants, automated lead routing, and tailored team workflows.",
        deliverables: [
          {
            title: "Custom AI Customer & Sales Assistants",
            description:
              "24/7 intelligent chat and inquiry responders trained on your exact product catalog, pricing, and company policies.",
          },
          {
            title: "Marketing & Content Workflow Systems",
            description:
              "Repeatable AI-assisted pipelines for product copywriting, visual asset creation, and multi-channel social scheduling.",
          },
          {
            title: "Operations & Document Automation",
            description:
              "Automated proposal drafting, report summarization, and inbox triage workflows tailored to your daily operations.",
          },
          {
            title: "Executive & Team AI Enablement",
            description:
              "Hands-on training workshops equipping your staff to use modern AI tools safely and productively.",
          },
        ],
        faqs: [
          {
            question: "Do we need technical developers on staff to use your AI solutions?",
            answer:
              "No. We build turnkey, user-friendly workflows and train your team so anyone can operate them effortlessly.",
          },
          {
            question: "How quickly can an AI workflow be deployed for our business?",
            answer:
              "Most customer inquiry assistants and internal content pipelines are configured and tested within 5 to 10 days.",
          },
        ],
        relatedLinks: [
          { href: "/", label: "Homepage" },
          { href: "/digital-marketing-lagos", label: "Digital Marketing" },
          { href: "/brand-identity-design", label: "Brand Identity" },
          { href: "/web-design-lagos", label: "Web Design" },
        ],
      }}
    />
  );
}
