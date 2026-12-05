import React from "react";
import Link from "next/link";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ConsultationForm } from "./ConsultationForm";

export interface ServicePageConfig {
  slug: string;
  serviceName: string;
  startingPrice: number;
  h1Main: string;
  h1Gold: string;
  subtitle: string;
  deliverables: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  relatedLinks: { href: string; label: string }[];
}

export function ServiceSubpage({ config }: { config: ServicePageConfig }) {
  const pageUrl = `https://barody.com.ng/${config.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: config.serviceName,
        provider: {
          "@type": "ProfessionalService",
          name: "Barody Consult",
          url: "https://barody.com.ng/",
          telephone: "+2348034292230",
          email: "barodyconsult@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lagos",
            addressCountry: "NG",
          },
        },
        areaServed: { "@type": "City", name: "Lagos" },
        offers: {
          "@type": "Offer",
          priceCurrency: "NGN",
          price: String(config.startingPrice),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://barody.com.ng/" },
          { "@type": "ListItem", position: 2, name: config.serviceName, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: config.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="relative z-10 pt-20">
        <section className="relative py-16 sm:py-24 border-b border-white/10 bg-grid-pattern">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
              <Link href="/" className="hover:text-champagne-300">
                Barody Consult
              </Link>
              <span>/</span>
              <span className="text-champagne-300">{config.serviceName}</span>
            </nav>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-champagne-500/15 border border-champagne-500/35 text-champagne-300 text-xs font-semibold mb-6">
              Lagos, Nigeria • Projects Starting from ₦{config.startingPrice.toLocaleString()}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
              {config.h1Main} <span className="gold-gradient-text italic">{config.h1Gold}</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-8">
              {config.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#book"
                className="gold-btn px-7 py-3.5 rounded-xl text-sm font-bold shadow-gold-sm"
              >
                Request Custom Proposal
              </a>
              <Link
                href="/"
                className="px-7 py-3.5 rounded-xl bg-slateDark-800 border border-white/15 hover:border-champagne-400/50 text-sm font-semibold text-white transition"
              >
                Explore Full Agency Portfolio
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 border-b border-white/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
              Executive Deliverables &amp; Scope
            </h2>
            <p className="text-sm text-slate-400 mb-10 max-w-2xl">
              Trusted by leading organizations including British Council, Smartwares N Products, and Teo-inspiro International.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {config.deliverables.map((d, i) => (
                <div
                  key={d.title}
                  className="p-6 rounded-2xl glass-card glass-card-hover"
                >
                  <div className="w-10 h-10 rounded-lg bg-champagne-500/15 border border-champagne-500/35 flex items-center justify-center text-champagne-300 font-bold mb-4">
                    0{i + 1}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{d.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{d.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 border-b border-white/10 bg-slateDark-950/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="font-serif text-3xl font-bold text-white mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {config.faqs.map((f) => (
                <div key={f.question} className="p-6 rounded-2xl glass-card">
                  <h3 className="text-base font-bold text-champagne-200 mb-2">{f.question}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className="py-16 sm:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="p-6 sm:p-10 rounded-3xl glass-card shadow-glass border border-champagne-500/35">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-2">
                Start Your {config.serviceName} Brief
              </h2>
              <p className="text-sm text-slate-400">
                Submissions route directly to{" "}
                <span className="text-champagne-300">barodyconsult@gmail.com</span> or call{" "}
                <a href="tel:+2348034292230" className="text-white underline">
                  0803 429 2230
                </a>
                .
              </p>
              <ConsultationForm defaultService={config.serviceName} />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {config.relatedLinks.map((lnk) => (
                <Link
                  key={lnk.href}
                  href={lnk.href}
                  className="px-4 py-2 rounded-xl bg-slateDark-800 border border-white/10 hover:border-champagne-400/50 text-xs font-semibold text-slate-300 hover:text-champagne-300 transition"
                >
                  {lnk.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
