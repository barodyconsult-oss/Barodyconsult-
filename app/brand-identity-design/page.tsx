import type { Metadata } from "next";
import { ServiceSubpage } from "@/components/ServiceSubpage";

export const metadata: Metadata = {
  title: "Brand Identity & Graphic Design Agency in Lagos",
  description:
    "Executive logo design, promotional product flyers, corporate profiles, and visual identity systems in Lagos by Barody Consult.",
  alternates: { canonical: "https://barody.com.ng/brand-identity-design" },
};

export default function BrandIdentityPage() {
  return (
    <ServiceSubpage
      config={{
        slug: "brand-identity-design",
        serviceName: "Graphic Design & Visual Identity",
        startingPrice: 50000,
        h1Main: "Executive Brand Identity &",
        h1Gold: "Visual Design",
        subtitle:
          "From iconic brand marks and packaging visuals to high-converting product flyers for leading retail brands, we craft cohesive visual systems that command immediate trust.",
        deliverables: [
          {
            title: "Logo Systems & Brand Guidelines",
            description:
              "Distinctive primary marks, typography pairings, color architecture, and comprehensive brand usage manuals.",
          },
          {
            title: "Commercial Product & Retail Flyers",
            description:
              "Clean, minimalist promotional product flyers and e-commerce visuals tailored for retail appliances, FMCG, and corporate launches.",
          },
          {
            title: "Corporate Profiles & Pitch Decks",
            description:
              "Boardroom-ready company profiles, capability statements, and investor presentation decks.",
          },
          {
            title: "Event & Institutional Collateral",
            description:
              "Banners, signage, social media launch kits, and print-ready executive publications.",
          },
        ],
        faqs: [
          {
            question: "What is the starting price for graphic design and brand identity packages?",
            answer:
              "Single promotional design suites start from ₦50,000, while complete corporate brand identity systems scale based on deliverables.",
          },
          {
            question: "Do you provide print-ready and digital source files?",
            answer:
              "Yes. Every project includes high-resolution print files (PDF/CMYK) alongside web-optimized PNG, JPG, and editable vector assets.",
          },
        ],
        relatedLinks: [
          { href: "/", label: "Homepage" },
          { href: "/digital-marketing-lagos", label: "Digital Marketing" },
          { href: "/web-design-lagos", label: "Web Design" },
          { href: "/ai-automation-consulting", label: "AI Solutions" },
        ],
      }}
    />
  );
}
