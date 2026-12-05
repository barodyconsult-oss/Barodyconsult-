import type { Metadata } from "next";
import { ServiceSubpage } from "@/components/ServiceSubpage";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Lagos, Nigeria",
  description:
    "Performance digital marketing, paid social media campaigns, SEO growth, and brand positioning in Lagos, Nigeria by Barody Consult.",
  alternates: { canonical: "https://barody.com.ng/digital-marketing-lagos" },
};

export default function DigitalMarketingPage() {
  return (
    <ServiceSubpage
      config={{
        slug: "digital-marketing-lagos",
        serviceName: "Digital Marketing & Brand Growth",
        startingPrice: 100000,
        h1Main: "Performance Digital Marketing in",
        h1Gold: "Lagos, Nigeria",
        subtitle:
          "We architect data-driven social media campaigns, search engine visibility, and conversion funnels that turn attention into measurable revenue for Nigerian brands and institutions.",
        deliverables: [
          {
            title: "Paid Social & Search Campaigns",
            description:
              "High-ROI Meta, Instagram, X, and Google Ads campaigns engineered around qualified lead generation and retail sales.",
          },
          {
            title: "Social Media Growth & Management",
            description:
              "Editorial calendars, executive copywriting, community management, and influencer amplification across Instagram, LinkedIn, and X.",
          },
          {
            title: "Local SEO & Search Dominance",
            description:
              "On-page technical optimization, Google Business Profile ranking, and keyword authority across Lagos and Nigeria.",
          },
          {
            title: "Conversion Analytics & Reporting",
            description:
              "Transparent monthly KPI dashboards tracking cost per lead, campaign ROAS, and audience engagement.",
          },
        ],
        faqs: [
          {
            question: "How much does digital marketing cost in Lagos with Barody Consult?",
            answer:
              "Retainers and campaign sprints start from ₦100,000 depending on channel scope, creative volume, and paid media management needs.",
          },
          {
            question: "Which platforms do you manage for Nigerian businesses?",
            answer:
              "We run full-funnel campaigns across Instagram, Facebook, X (Twitter), LinkedIn, YouTube, and Google Search.",
          },
        ],
        relatedLinks: [
          { href: "/", label: "Homepage" },
          { href: "/brand-identity-design", label: "Brand Identity" },
          { href: "/web-design-lagos", label: "Web Design" },
          { href: "/ai-automation-consulting", label: "AI Solutions" },
        ],
      }}
    />
  );
}
