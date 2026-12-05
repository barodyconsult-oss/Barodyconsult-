"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SocialLinks } from "@/components/SocialLinks";
import { ConsultationForm } from "@/components/ConsultationForm";

const heroModes = {
  growth: {
    badge: "Campaign Performance • Q4 Snapshot",
    metricLabel: "Average Client Lead Velocity",
    metricValue: "+218%",
    subtext: "Driven by precision Meta/Google ad funnels & high-converting landing pages.",
    bars: [
      { label: "Ad Conversion Rate", val: "88%", width: "88%" },
      { label: "Audience Retention", val: "94%", width: "94%" },
      { label: "Cost-Per-Acquisition Drop", val: "-41%", width: "76%" },
    ],
  },
  brand: {
    badge: "Visual Authority Suite • Lagos & Global",
    metricLabel: "Brand Recognition Lift",
    metricValue: "3.4x",
    subtext: "Cohesive executive brand identities, product flyers & investor pitch decks.",
    bars: [
      { label: "Visual Consistency Score", val: "99%", width: "99%" },
      { label: "Campaign Engagement", val: "86%", width: "86%" },
      { label: "Print & Digital Readiness", val: "100%", width: "100%" },
    ],
  },
  ai: {
    badge: "Intelligent Automation • 24/7 Operations",
    metricLabel: "Manual Support Hours Saved",
    metricValue: "26 hrs/wk",
    subtext: "Custom WhatsApp & web AI assistants handling inquiries, bookings & CRM sync.",
    bars: [
      { label: "Instant Response Coverage", val: "24/7", width: "100%" },
      { label: "Lead Qualification Speed", val: "95%", width: "95%" },
      { label: "Workflow Accuracy", val: "97%", width: "97%" },
    ],
  },
};

const roadmapGoalsData = {
  sales: {
    badge: "Growth Acceleration Roadmap",
    title: "High-Velocity Customer Acquisition & Conversion Engine",
    summary:
      "Ideal for businesses seeking immediate, measurable increases in qualified leads, online sales, and brand visibility across Lagos and key digital channels.",
    phases: [
      {
        step: "Week 1: Offer & Funnel Audit",
        desc: "Sharpen your value proposition, landing page conversion flow, and audience targeting segments.",
      },
      {
        step: "Week 2: High-Impact Creative Assets",
        desc: "Design scroll-stopping promotional flyers, ad carousels, and persuasive copy.",
      },
      {
        step: "Weeks 3–4: Precision Ad Launch & Scaling",
        desc: "Deploy Meta & Google campaigns with live ROI tracking and WhatsApp lead routing.",
      },
    ],
    outcome: "Expected Impact: 2x–3.5x increase in qualified inbound leads within 45 days.",
    ctaService: "Digital Marketing & Brand Growth",
  },
  brand: {
    badge: "Visual Authority Roadmap",
    title: "Premium Brand Identity & Executive Collateral Overhaul",
    summary:
      "Built for ambitious companies ready to command premium pricing, win institutional contracts, and stand out instantly online and in print.",
    phases: [
      {
        step: "Week 1: Brand Positioning & Visual Direction",
        desc: "Define brand architecture, color psychology, typography, and market differentiation.",
      },
      {
        step: "Week 2: Core Identity & Flyer Suite",
        desc: "Craft logo systems, product promotional flyers, social templates, and packaging.",
      },
      {
        step: "Week 3: Corporate Deck & Brand Guidelines",
        desc: "Deliver investor pitch decks, company profiles, and a ready-to-use brand bible.",
      },
    ],
    outcome:
      "Expected Impact: Instant executive credibility and higher customer trust across all touchpoints.",
    ctaService: "Graphic Design & Visual Identity",
  },
  automate: {
    badge: "AI Efficiency Roadmap",
    title: "24/7 Intelligent Customer Support & Workflow Automation",
    summary:
      "Designed for busy teams losing leads to slow response times or drowning in repetitive customer inquiries and manual admin.",
    phases: [
      {
        step: "Week 1: Workflow & FAQ Mapping",
        desc: "Identify high-volume customer questions, booking steps, and CRM handoff triggers.",
      },
      {
        step: "Week 2: Custom AI Agent Training",
        desc: "Build and train your branded AI assistant for WhatsApp and website live chat.",
      },
      {
        step: "Week 3: Integration & Team Handover",
        desc: "Connect automated lead alerts to your team and train staff on effortless oversight.",
      },
    ],
    outcome:
      "Expected Impact: Save 20+ hours weekly while responding to every customer in under 5 seconds.",
    ctaService: "AI Support & Business Automation",
  },
  website: {
    badge: "Digital Flagship Roadmap",
    title: "Modern, High-Converting Website or E-Commerce Launch",
    summary:
      "Tailored for organizations needing a fast, mobile-first web presence that turns visitors into booked consultations or paid orders.",
    phases: [
      {
        step: "Weeks 1–2: UX Architecture & Bespoke UI Design",
        desc: "Map customer journeys and design an executive, mobile-responsive interface.",
      },
      {
        step: "Weeks 3–4: Engineering, Payments & SEO",
        desc: "Develop with sub-2-second load speeds, payment gateways, and search optimization.",
      },
      {
        step: "Week 5: Quality Assurance & Launch",
        desc: "Full device testing, analytics activation, and easy content management training.",
      },
    ],
    outcome:
      "Expected Impact: A 24/7 digital flagship engineered for credibility, speed, and conversions.",
    ctaService: "Web Solutions & Digital Experiences",
  },
};

const portfolioItems = [
  {
    id: "british-council",
    category: "campaigns",
    categoryLabel: "Digital Campaigns",
    client: "British Council",
    title: "Youth & Education Outreach Visuals & Digital Communications",
    summary:
      "Designed cohesive program banners, interactive social media carousels, and targeted digital outreach assets optimized for mobile engagement.",
    metric: "+210% Program Registration Reach",
  },
  {
    id: "smartwares-flyers",
    category: "brand",
    categoryLabel: "Brand & Flyers",
    client: "Smartwares N Products",
    title: "Smartwares N Products Promotional Flyers & Digital Catalog",
    summary:
      "Created a signature champagne-gold and dark-slate promotional flyer series, seasonal sales banners, and clean product showcase layouts.",
    metric: "+185% Distributor & Retail Orders",
  },
  {
    id: "teoinspiro-portal",
    category: "web",
    categoryLabel: "Web Platforms",
    client: "Teo-inspiro International",
    title: "Executive Advisory Portal & AI-Enabled Client Funnel",
    summary:
      "Architected a high-contrast executive web experience paired with automated inquiry routing and branded presentation decks.",
    metric: "2.6x Executive Briefing Bookings",
  },
  {
    id: "smartwares-ai",
    category: "ai",
    categoryLabel: "AI Solutions",
    client: "Smartwares N Products",
    title: "24/7 WhatsApp Product Inquiry & Order Concierge",
    summary:
      "Deployed a custom AI assistant trained on Smartwares N Products’ catalog—answering customer queries in under 4 seconds.",
    metric: "76% Customer Inquiries Automated",
  },
  {
    id: "british-council-deck",
    category: "brand",
    categoryLabel: "Brand & Flyers",
    client: "British Council",
    title: "Stakeholder Impact Report & Executive Presentation Suite",
    summary:
      "Engineered an executive presentation template and stakeholder briefing brochure combining clear infographics with institutional authority.",
    metric: "100% Brand Guideline Compliance",
  },
  {
    id: "teoinspiro-summit",
    category: "campaigns",
    categoryLabel: "Digital Campaigns",
    client: "Teo-inspiro International",
    title: "Pan-African Leadership Summit Paid Media & Funnel",
    summary:
      "Produced executive video snippets, speaker spotlight flyers, and conversion-tracked registration funnels exceeding seat capacity.",
    metric: "4.6x Return on Ad Spend (ROAS)",
  },
];

export default function HomePage() {
  const [heroMode, setHeroMode] = useState<"growth" | "brand" | "ai">("growth");
  const [portfolioFilter, setPortfolioFilter] = useState("all");
  const [activeGoal, setActiveGoal] = useState<"sales" | "brand" | "automate" | "website">("sales");
  const [bookingTopic, setBookingTopic] = useState<string | null>(null);
  const [estimatorOpen, setEstimatorOpen] = useState(false);
  const [selectedEst, setSelectedEst] = useState<number[]>([50000]);
  const [estPace, setEstPace] = useState(1.0);

  const currentHero = heroModes[heroMode];
  const currentRoadmap = roadmapGoalsData[activeGoal];
  const filteredPortfolio =
    portfolioFilter === "all"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === portfolioFilter);

  const toggleEstItem = (val: number) => {
    setSelectedEst((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const rawBase = selectedEst.reduce((a, b) => a + b, 0);
  const estBase = Math.round(rawBase * estPace);
  const estUpper = Math.round(estBase * 1.4);

  return (
    <>
      {/* Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-champagne-500/12 blur-[130px]" />
        <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-amber-500/10 blur-[130px]" />
      </div>

      <Navbar onOpenBooking={(topic) => setBookingTopic(topic)} />

      <main className="relative z-10">
        {/* 1. HERO SECTION */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-grid-pattern border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slateDark-800/90 border border-champagne-500/35 text-champagne-300 text-xs sm:text-sm font-medium shadow-gold-sm">
                  <span className="w-2 h-2 rounded-full bg-champagne-400 animate-ping" />
                  <span>Premier Digital &amp; AI Growth Partner • Lagos, Nigeria</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold tracking-tight text-white leading-[1.12]">
                  Elevating Brands Through{" "}
                  <span className="font-serif italic font-bold gold-gradient-text">
                    Strategic Design,
                  </span>{" "}
                  Digital Growth &amp; Intelligent AI
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  We partner with leading institutions, ambitious SMEs, and enterprise brands across Nigeria and beyond to craft unforgettable visual identities, high-converting web platforms, and practical AI workflows that accelerate growth.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <button
                    onClick={() => setBookingTopic("New Project Inquiry")}
                    className="w-full sm:w-auto gold-btn px-8 py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <span>Start Your Project</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                  <a
                    href="#services"
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-semibold text-white bg-slateDark-800/80 hover:bg-slateDark-800 border border-white/15 hover:border-champagne-400/60 transition-all flex items-center justify-center"
                  >
                    Explore Services
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Executive Impact Dashboard */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-md lg:max-w-none animate-float">
                  <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-champagne-500/35 via-transparent to-champagne-300/20 blur-lg opacity-80" />
                  <div className="relative glass-card rounded-3xl p-6 sm:p-7 shadow-glass">
                    <div className="flex items-center justify-between pb-5 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                        <span className="w-3 h-3 rounded-full bg-champagne-400" />
                        <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="text-xs font-semibold tracking-wider uppercase text-champagne-300">
                        Barody Growth Command
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slateDark-950/90 border border-white/5 text-xs font-semibold">
                      {(["growth", "brand", "ai"] as const).map((m) => (
                        <button
                          key={m}
                          onClick={() => setHeroMode(m)}
                          className={`py-2 px-2 rounded-lg transition-all cursor-pointer ${
                            heroMode === m
                              ? "bg-gradient-to-r from-champagne-300 to-champagne-600 text-slateDark-950 font-bold"
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          {m === "growth" ? "Digital ROI" : m === "brand" ? "Brand Suite" : "AI Engine"}
                        </button>
                      ))}
                    </div>

                    <div className="mt-5 space-y-5">
                      <div className="p-4 rounded-2xl bg-slateDark-950/80 border border-champagne-500/25">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-400">
                          {currentHero.badge}
                        </span>
                        <div className="mt-2 flex items-baseline justify-between gap-2">
                          <span className="text-xs text-slate-400">{currentHero.metricLabel}</span>
                          <span className="text-3xl font-extrabold gold-gradient-text">
                            {currentHero.metricValue}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                          {currentHero.subtext}
                        </p>
                      </div>

                      <div className="space-y-3.5 pt-1">
                        {currentHero.bars.map((b) => (
                          <div key={b.label}>
                            <div className="flex justify-between text-xs font-medium mb-1.5">
                              <span className="text-slate-300">{b.label}</span>
                              <span className="text-champagne-300 font-bold">{b.val}</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slateDark-950 overflow-hidden border border-white/5">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-champagne-600 via-champagne-500 to-champagne-300 transition-all duration-500"
                                style={{ width: b.width }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trusted Organizations Banner */}
            <div className="mt-14 pt-8 border-t border-white/10">
              <p className="text-center text-xs font-bold uppercase tracking-[0.26em] text-slate-400 mb-6">
                Trusted by Leading Institutions &amp; Growth-Driven Enterprises
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {[
                  "BRITISH COUNCIL",
                  "SMARTWARES N PRODUCTS",
                  "TEO-INSPIRO INTERNATIONAL",
                ].map((org) => (
                  <div
                    key={org}
                    className="glass-card rounded-2xl px-6 py-4 flex items-center justify-center gap-3 border border-champagne-500/25 hover:border-champagne-300/60 transition-colors"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-champagne-300 to-champagne-600" />
                    <span className="text-sm sm:text-base font-extrabold tracking-wide text-white">
                      {org}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. CORE SERVICES */}
        <section id="services" className="py-20 lg:py-28 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-400">
                  Core Capabilities
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 leading-tight">
                  Four Pillars of Modern{" "}
                  <span className="font-serif italic gold-gradient-text">Market Leadership</span>
                </h2>
              </div>
              <button
                onClick={() => setEstimatorOpen(true)}
                className="px-5 py-3 rounded-xl bg-slateDark-800 hover:bg-slateDark-700 border border-champagne-500/45 text-champagne-300 text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-gold-sm self-start lg:self-auto"
              >
                <span>Interactive Scope &amp; Estimator (From ₦50k)</span>
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {[
                {
                  badge: "01 • Growth",
                  title: "Digital Marketing & Brand Growth",
                  desc: "Turn attention into measurable revenue. We engineer data-backed social media strategies, precision paid ad campaigns, and conversion funnels.",
                  points: [
                    "Social Media Strategy & Executive Content Management",
                    "Targeted Meta, Google & LinkedIn Ad Campaigns",
                    "Local SEO & Conversion Funnel Optimization",
                  ],
                  href: "/digital-marketing-lagos",
                },
                {
                  badge: "02 • Identity",
                  title: "Graphic Design & Visual Identity",
                  desc: "Command instant authority at every touchpoint. From iconic brand systems to high-impact promotional product flyers and investor pitch decks.",
                  points: [
                    "Complete Brand Identity, Logos & Style Guidelines",
                    "Promotional Product Flyers, Packaging & Print Collateral",
                    "Corporate Profiles & Investor Presentation Decks",
                  ],
                  href: "/brand-identity-design",
                },
                {
                  badge: "03 • Web",
                  title: "Web Solutions & Digital Experiences",
                  desc: "Your digital flagship built for speed, trust, and conversions. Bespoke corporate websites, seamless e-commerce storefronts, and mobile portals.",
                  points: [
                    "High-Converting Corporate & Executive Websites",
                    "E-Commerce Storefronts with Local & Global Payments",
                    "Technical SEO, SSL Security & Sub-2s Mobile Speed",
                  ],
                  href: "/web-design-lagos",
                },
                {
                  badge: "04 • AI Edge",
                  title: "AI Support & Business Automation",
                  desc: "Practical artificial intelligence that eliminates repetitive busywork. 24/7 WhatsApp & web customer assistants and smart internal workflows.",
                  points: [
                    "24/7 AI Customer Support Agents (Web & WhatsApp)",
                    "Custom CRM, Invoicing & Operations Automation",
                    "Executive & Team AI Enablement Training",
                  ],
                  href: "/ai-automation-consulting",
                },
              ].map((srv) => (
                <div
                  key={srv.title}
                  className="glass-card glass-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-champagne-300 border border-champagne-500/25">
                      {srv.badge}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-5">{srv.title}</h3>
                    <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                      {srv.desc}
                    </p>
                    <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                      {srv.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-champagne-400 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={srv.href}
                      className="text-sm font-bold text-champagne-300 hover:text-champagne-200 flex items-center gap-1.5"
                    >
                      <span>Explore Service Page</span>
                      <span>→</span>
                    </Link>
                    <button
                      onClick={() => setBookingTopic(srv.title)}
                      className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-white/5 hover:bg-gradient-to-r hover:from-champagne-300 hover:to-champagne-600 hover:text-slateDark-950 text-slate-200 transition-all cursor-pointer"
                    >
                      Request Proposal
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. PORTFOLIO SHOWCASE */}
        <section id="portfolio" className="py-20 lg:py-28 bg-slateDark-950/60 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-400">
                  Selected Case Studies
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3">
                  Crafted for <span className="font-serif italic gold-gradient-text">Measurable Impact</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All Work" },
                  { id: "brand", label: "Brand & Flyers" },
                  { id: "web", label: "Web Platforms" },
                  { id: "campaigns", label: "Digital Campaigns" },
                  { id: "ai", label: "AI Solutions" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setPortfolioFilter(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
                      portfolioFilter === tab.id
                        ? "font-bold bg-gradient-to-r from-champagne-300 to-champagne-600 text-slateDark-950"
                        : "font-semibold bg-slateDark-800 text-slate-300 hover:text-white border border-white/10"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPortfolio.map((item) => (
                <article
                  key={item.id}
                  className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slateDark-950 text-champagne-300 border border-champagne-500/35">
                        {item.categoryLabel}
                      </span>
                      <span className="text-xs font-bold text-champagne-400">{item.client}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-emerald-400">{item.metric}</span>
                    <button
                      onClick={() => setBookingTopic(`Similar to: ${item.title}`)}
                      className="text-xs font-bold text-champagne-300 hover:text-white cursor-pointer"
                    >
                      Inquire →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. AI READINESS EXPLORER */}
        <section id="ai-edge" className="py-20 lg:py-28 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-champagne-500/15 border border-champagne-500/35 text-champagne-300 text-xs font-bold uppercase tracking-[0.2em]">
                Interactive Strategy Tool
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 leading-tight">
                Business Growth &amp;{" "}
                <span className="font-serif italic gold-gradient-text">AI Readiness Explorer</span>
              </h2>
            </div>

            <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10 shadow-glass">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                    1. Select Your Primary Objective
                  </p>
                  {(
                    [
                      {
                        key: "sales",
                        title: "Boost Online Sales & Leads",
                        sub: "Targeted ads, funnels & social growth",
                      },
                      {
                        key: "brand",
                        title: "Refresh Brand & Product Visuals",
                        sub: "Premium identity, flyers & pitch decks",
                      },
                      {
                        key: "automate",
                        title: "Automate Customer Workflows",
                        sub: "24/7 AI support, WhatsApp & CRM bots",
                      },
                      {
                        key: "website",
                        title: "Launch a Modern Website",
                        sub: "Corporate flagship or e-commerce store",
                      },
                    ] as const
                  ).map((g) => (
                    <button
                      key={g.key}
                      onClick={() => setActiveGoal(g.key)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        activeGoal === g.key
                          ? "border-champagne-500 bg-champagne-500/15"
                          : "border-white/10 bg-slateDark-950/60 hover:border-champagne-500/45"
                      }`}
                    >
                      <div>
                        <p className="font-bold text-white text-sm sm:text-base">{g.title}</p>
                        <p className="text-xs text-slate-300">{g.sub}</p>
                      </div>
                      <span className="text-champagne-300 font-bold">→</span>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-7 bg-slateDark-950/90 border border-champagne-500/30 rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                    <span className="text-xs font-bold uppercase tracking-widest text-champagne-400">
                      {currentRoadmap.badge}
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 font-semibold">
                      Tailored Blueprint
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-4">
                    {currentRoadmap.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    {currentRoadmap.summary}
                  </p>
                  <div className="mt-5 space-y-3">
                    {currentRoadmap.phases.map((p, idx) => (
                      <div
                        key={p.step}
                        className="p-4 rounded-xl bg-slateDark-900/90 border border-white/10 flex items-start gap-3.5"
                      >
                        <div className="w-7 h-7 rounded-lg bg-champagne-500/20 border border-champagne-500/40 text-champagne-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          0{idx + 1}
                        </div>
                        <div>
                          <p className="font-bold text-white text-sm">{p.step}</p>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">{p.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 rounded-xl bg-champagne-500/15 border border-champagne-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs sm:text-sm font-semibold text-champagne-200">
                      {currentRoadmap.outcome}
                    </p>
                    <button
                      onClick={() => setBookingTopic(currentRoadmap.ctaService)}
                      className="gold-btn px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer"
                    >
                      Deploy This Roadmap
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. TESTIMONIALS */}
        <section id="process" className="py-20 lg:py-28 bg-slateDark-950/60 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-400">
                Client Endorsements
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                Trusted by Visionary Leaders &amp; Institutions
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="glass-card rounded-3xl p-8 flex flex-col justify-between border border-champagne-500/25">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-champagne-400 text-lg">★★★★★</div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-champagne-500/15 text-champagne-300 border border-champagne-500/30">
                      Smartwares N Products
                    </span>
                  </div>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic">
                    &ldquo;Barody Consult elevated Smartwares N Products with striking promotional product visuals, cohesive brand collateral, and high-converting digital campaigns. Their strategic execution directly accelerated our customer engagement and retail sales momentum across Nigeria.&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-champagne-300 to-champagne-600 text-slateDark-950 font-extrabold flex items-center justify-center text-sm shadow-gold-sm">
                    SO
                  </div>
                  <div>
                    <p className="font-bold text-white text-base">Steve Okafor</p>
                    <p className="text-xs text-slate-400">CEO, Smartwares N Products</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-3xl p-8 flex flex-col justify-between border border-champagne-500/25">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-champagne-400 text-lg">★★★★★</div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-champagne-500/15 text-champagne-300 border border-champagne-500/30">
                      Teo-inspiro International
                    </span>
                  </div>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic">
                    &ldquo;Working with Barody Consult transformed how we communicate our executive programs and scale our digital reach. Their mastery of modern web architecture, visual storytelling, and AI-enabled workflows makes them an indispensable consulting partner.&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-champagne-300 to-champagne-600 text-slateDark-950 font-extrabold flex items-center justify-center text-sm shadow-gold-sm">
                    OO
                  </div>
                  <div>
                    <p className="font-bold text-white text-base">Dr. Oghenefego Ofili</p>
                    <p className="text-xs text-slate-400">Teo-inspiro International</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CONTACT & CONSULTATION SECTION (WITH SOCIAL MEDIA ICONS) */}
        <section id="contact" className="py-20 lg:py-28 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-400">
                  Initiate a Conversation
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  Ready to <span className="font-serif italic gold-gradient-text">Elevate Your Brand?</span>
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Connect directly with our Lagos consulting desk. Whether you need a complete digital overhaul, high-converting marketing assets, or intelligent AI automation, we respond within 2 business hours.
                </p>

                <div className="space-y-4 pt-2">
                  <a
                    href="tel:+2348034292230"
                    className="glass-card rounded-2xl p-4 flex items-center gap-4 hover:border-champagne-300/60 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-champagne-500/20 border border-champagne-500/35 text-champagne-300 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                        Direct Executive Line
                      </p>
                      <p className="text-base font-bold text-white mt-0.5">+234 803 429 2230</p>
                    </div>
                  </a>

                  <a
                    href="mailto:barodyconsult@gmail.com"
                    className="glass-card rounded-2xl p-4 flex items-center gap-4 hover:border-champagne-300/60 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-champagne-500/20 border border-champagne-500/35 text-champagne-300 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                        Official Email
                      </p>
                      <p className="text-base font-bold text-white mt-0.5">
                        barodyconsult@gmail.com
                      </p>
                    </div>
                  </a>

                  {/* Social Media Icons (@barody_ng on Facebook, Twitter/X, Instagram + LinkedIn) */}
                  <SocialLinks />
                </div>

                <div className="pt-2">
                  <a
                    href="https://wa.me/2348034292230?text=Hello%20Barody%20Consult%2C%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-3 shadow-lg transition-all"
                  >
                    <span>Chat Instantly on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10 shadow-glass">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Start Your Project Brief
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Share your goals below and a Senior Consultant will prepare a tailored roadmap.
                  </p>
                  <ConsultationForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenBooking={(topic) => setBookingTopic(topic)} />

      {/* BOOKING MODAL */}
      {bookingTopic && (
        <div
          onClick={() => setBookingTopic(null)}
          className="fixed inset-0 z-50 bg-slateDark-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl glass-card rounded-3xl p-6 sm:p-8 shadow-glass border border-champagne-500/40 my-8"
          >
            <button
              onClick={() => setBookingTopic(null)}
              aria-label="Close Modal"
              className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-slateDark-800 hover:bg-slateDark-700 text-slate-300 hover:text-white flex items-center justify-center border border-white/10 cursor-pointer"
            >
              ✕
            </button>
            <span className="text-xs font-bold uppercase tracking-widest text-champagne-400">
              Executive Desk • Lagos
            </span>
            <h3 className="text-2xl font-bold text-white mt-2 pr-8">
              Book Your Strategy Consultation
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Selected Focus: <span className="text-champagne-300 font-semibold">{bookingTopic}</span>
            </p>
            <ConsultationForm defaultService={bookingTopic} />
          </div>
        </div>
      )}

      {/* ESTIMATOR MODAL */}
      {estimatorOpen && (
        <div
          onClick={() => setEstimatorOpen(false)}
          className="fixed inset-0 z-50 bg-slateDark-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl glass-card rounded-3xl p-6 sm:p-8 shadow-glass border border-champagne-500/40 my-8"
          >
            <button
              onClick={() => setEstimatorOpen(false)}
              aria-label="Close Modal"
              className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-slateDark-800 hover:bg-slateDark-700 text-slate-300 hover:text-white flex items-center justify-center border border-white/10 cursor-pointer"
            >
              ✕
            </button>
            <span className="text-xs font-bold uppercase tracking-widest text-champagne-400">
              Interactive Scope Builder
            </span>
            <h3 className="text-2xl font-bold text-white mt-2 pr-8">
              Project Scope &amp; Investment Estimator
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Engagements start from <strong className="text-champagne-300">₦50,000</strong>.
            </p>

            <div className="mt-5 space-y-2.5">
              {[
                {
                  val: 50000,
                  title: "Graphic Design & Visual Identity",
                  sub: "Logo suite, promotional flyers, social templates & brand guide",
                  tag: "From ₦50k",
                },
                {
                  val: 100000,
                  title: "Digital Marketing & Brand Growth",
                  sub: "Campaign strategy, ad creatives & conversion optimization",
                  tag: "From ₦100k",
                },
                {
                  val: 150000,
                  title: "AI Support & Business Automation",
                  sub: "24/7 AI WhatsApp & web concierge + automated lead capture",
                  tag: "From ₦150k",
                },
                {
                  val: 200000,
                  title: "Web Solutions & Digital Experiences",
                  sub: "Responsive UI/UX, SEO & local/global payment integration",
                  tag: "From ₦200k",
                },
              ].map((opt) => (
                <label
                  key={opt.val}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slateDark-950/90 border border-white/10 hover:border-champagne-500/45 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={selectedEst.includes(opt.val)}
                      onChange={() => toggleEstItem(opt.val)}
                      className="w-4 h-4 accent-amber-400"
                    />
                    <div>
                      <p className="text-sm font-bold text-white">{opt.title}</p>
                      <p className="text-xs text-slate-400">{opt.sub}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-champagne-300">{opt.tag}</span>
                </label>
              ))}
            </div>

            <div className="mt-4">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Delivery Timeline Pace
              </label>
              <select
                value={estPace}
                onChange={(e) => setEstPace(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-slateDark-950 border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-champagne-400"
              >
                <option value={1.0}>Standard Delivery (1.0x — Starting from ₦50,000)</option>
                <option value={1.25}>Priority Fast-Track (1.25x — Accelerated Turnaround)</option>
                <option value={1.5}>Enterprise / Multi-Channel Rollout (1.5x)</option>
              </select>
            </div>

            <div className="mt-5 p-4 rounded-2xl bg-champagne-500/15 border border-champagne-500/40 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-300">Estimated Investment Range</p>
                <p className="text-xl sm:text-2xl font-extrabold gold-gradient-text">
                  {selectedEst.length === 0
                    ? "Select at least 1 deliverable (From ₦50,000)"
                    : `₦${estBase.toLocaleString()} – ₦${estUpper.toLocaleString()}`}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setEstimatorOpen(false);
                  setBookingTopic("Full-Suite Brand & Digital Transformation");
                }}
                className="flex-1 gold-btn py-3.5 rounded-xl text-sm font-bold cursor-pointer"
              >
                Lock In Scope &amp; Request Quote
              </button>
              <button
                onClick={() => setEstimatorOpen(false)}
                className="px-6 py-3.5 rounded-xl bg-slateDark-800 text-slate-300 hover:text-white text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
