"use client";

import React, { useState } from "react";

interface ConsultationFormProps {
  defaultService?: string;
}

export function ConsultationForm({
  defaultService = "Digital Marketing & Brand Growth",
}: ConsultationFormProps) {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState("₦50,000 – ₦150,000");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedData, setSubmittedData] = useState<{
    refId: string;
    name: string;
    service: string;
    mailtoUrl: string;
    whatsappUrl: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim() || !email.includes("@") || !phone.trim() || !summary.trim()) {
      setErrorMsg(
        "Please complete all required fields (*) with a valid email address so our team can prepare your proposal."
      );
      return;
    }

    setLoading(true);
    const refId = `BC-${Math.floor(1000 + Math.random() * 9000)}`;
    const subjectLine = `New Barody Consult Inquiry — ${service} (${refId})`;
    const formattedBody = [
      `Reference ID: ${refId}`,
      `Client Name: ${fullName}`,
      `Organization: ${companyName || "Not specified"}`,
      `Work Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `Service Focus: ${service}`,
      `Estimated Investment: ${budget}`,
      ``,
      `Project Brief & Goals:`,
      `${summary}`,
    ].join("\n");

    const mailtoUrl = `mailto:barodyconsult@gmail.com?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(formattedBody)}`;
    const whatsappText = `Hello Barody Consult, I just submitted a consultation request (${refId}).\n\n*Name:* ${fullName}\n*Company:* ${
      companyName || "N/A"
    }\n*Service:* ${service}\n*Brief:* ${summary}`;
    const whatsappUrl = `https://wa.me/2348034292230?text=${encodeURIComponent(whatsappText)}`;

    try {
      await fetch("https://formsubmit.co/ajax/barodyconsult@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: subjectLine,
          _template: "table",
          _captcha: "false",
          Reference_ID: refId,
          Client_Name: fullName,
          Company: companyName || "Not specified",
          Email: email,
          Phone_WhatsApp: phone,
          Service_Interest: service,
          Estimated_Investment: budget,
          Project_Brief: summary,
        }),
      });
    } catch {
      // Handled gracefully with direct email & WhatsApp handoff buttons
    }

    setLoading(false);
    setSubmittedData({
      refId,
      name: fullName,
      service,
      mailtoUrl,
      whatsappUrl,
    });
    setFullName("");
    setCompanyName("");
    setEmail("");
    setPhone("");
    setSummary("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Oluwaseun Adeyemi"
            className="w-full px-4 py-3.5 rounded-xl bg-slateDark-950/90 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-champagne-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Company / Organization
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g., Smartwares N Products"
            className="w-full px-4 py-3.5 rounded-xl bg-slateDark-950/90 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-champagne-400 transition-colors"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Work Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-4 py-3.5 rounded-xl bg-slateDark-950/90 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-champagne-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 803 000 0000"
            className="w-full px-4 py-3.5 rounded-xl bg-slateDark-950/90 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-champagne-400 transition-colors"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Primary Service *
          </label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-4 py-3.5 rounded-xl bg-slateDark-950/90 border border-white/10 text-white text-sm focus:outline-none focus:border-champagne-400 transition-colors"
          >
            <option value="Digital Marketing & Brand Growth">
              Digital Marketing &amp; Brand Growth
            </option>
            <option value="Graphic Design & Visual Identity">
              Graphic Design &amp; Visual Identity
            </option>
            <option value="Web Solutions & Digital Experiences">
              Web Solutions &amp; Digital Experiences
            </option>
            <option value="AI Support & Business Automation">
              AI Support &amp; Business Automation
            </option>
            <option value="Full-Suite Brand & Digital Transformation">
              Full-Suite Brand &amp; Digital Transformation
            </option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Estimated Investment
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-4 py-3.5 rounded-xl bg-slateDark-950/90 border border-white/10 text-white text-sm focus:outline-none focus:border-champagne-400 transition-colors"
          >
            <option value="₦50,000 – ₦150,000">₦50,000 – ₦150,000</option>
            <option value="₦150,000 – ₦350,000">₦150,000 – ₦350,000</option>
            <option value="₦350,000 – ₦750,000">₦350,000 – ₦750,000</option>
            <option value="₦750,000 – ₦1,500,000">₦750,000 – ₦1,500,000</option>
            <option value="₦1,500,000+ Enterprise">
              ₦1,500,000+ (Enterprise / Multi-Service)
            </option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
          Project Objectives &amp; Timeline *
        </label>
        <textarea
          rows={4}
          required
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Tell us about your brand, target goals, and desired launch timeline..."
          className="w-full px-4 py-3.5 rounded-xl bg-slateDark-950/90 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-champagne-400 transition-colors"
        />
      </div>

      {errorMsg && (
        <div className="rounded-2xl p-4 text-sm bg-rose-500/15 border border-rose-500/40 text-rose-200">
          {errorMsg}
        </div>
      )}

      {submittedData && (
        <div className="rounded-2xl p-5 text-sm bg-emerald-500/15 border border-emerald-500/40 text-emerald-100 leading-relaxed space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-lg text-emerald-300">✓</span>
            <div>
              <p className="font-bold text-white">
                Project Brief Dispatched — Reference #{submittedData.refId}
              </p>
              <p className="mt-1 text-slate-200">
                Thank you, <strong>{submittedData.name}</strong>. Your inquiry for{" "}
                <strong>{submittedData.service}</strong> has been queued for{" "}
                <strong>barodyconsult@gmail.com</strong>. A Senior Consultant will follow up within 2 business hours.
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 pt-1">
            <a
              href={submittedData.mailtoUrl}
              className="gold-btn py-3 px-4 rounded-xl text-xs font-bold text-center"
            >
              Send via Email App
            </a>
            <a
              href={submittedData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold text-center transition-colors"
            >
              Fast-Track on WhatsApp
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full gold-btn py-4 rounded-xl text-base font-bold tracking-wide cursor-pointer shadow-gold-sm disabled:opacity-70"
      >
        {loading ? "Dispatching to Barody Consult..." : "Submit Project Inquiry"}
      </button>
    </form>
  );
}
