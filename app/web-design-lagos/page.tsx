import type { Metadata } from "next";
import { ServiceSubpage } from "@/components/ServiceSubpage";

export const metadata: Metadata = {
  title: "Web Design & Development Company in Lagos",
  description:
    "Custom corporate websites, high-converting landing pages, and fast mobile-first web platforms built in Lagos by Barody Consult.",
  alternates: { canonical: "https://barody.com.ng/web-design-lagos" },
};

export default function WebDesignPage() {
  return (
    <ServiceSubpage
      config={{
        slug: "web-design-lagos",
        serviceName: "Web Solutions & Digital Experiences",
        startingPrice: 200000,
        h1Main: "High-Converting Web Design &",
        h1Gold: "Digital Platforms",
        subtitle:
          "We design and launch fast, mobile-first corporate websites and e-commerce experiences built for speed, SEO visibility, and effortless customer conversion.",
        deliverables: [
          {
            title: "Corporate & Executive Websites",
            description:
              "Bespoke multi-page websites engineered to position Nigerian enterprises, consultancies, and institutions with authority.",
          },
          {
            title: "E-Commerce & Product Catalogs",
            description:
              "Streamlined product showcases with WhatsApp checkout integration, Paystack/Flutterwave readiness, and fast mobile browsing.",
          },
          {
            title: "Technical SEO & Speed Architecture",
            description:
              "Clean semantic code, structured schema markup, Open Graph social cards, and sub-second mobile load performance.",
          },
          {
            title: "Domain, SSL & Managed Care",
            description:
              "End-to-end deployment on global edge infrastructure with custom .com.ng or .com domain configuration and SSL security.",
          },
        ],
        faqs: [
          {
            question: "How long does it take to build and launch a website?",
            answer:
              "Focused executive websites and landing platforms typically launch within 7 to 14 business days once brand content is approved.",
          },
          {
            question: "Can you help connect our .com.ng domain and business email?",
            answer:
              "Yes. We handle complete DNS configuration, HTTPS/SSL setup, and Google Search Console indexing.",
          },
        ],
        relatedLinks: [
          { href: "/", label: "Homepage" },
          { href: "/digital-marketing-lagos", label: "Digital Marketing" },
          { href: "/brand-identity-design", label: "Brand Identity" },
          { href: "/ai-automation-consulting", label: "AI Solutions" },
        ],
      }}
    />
  );
}
