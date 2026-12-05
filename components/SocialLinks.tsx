import React from "react";

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  const socials = [
    {
      name: "Facebook",
      handle: "@barody_ng",
      href: "https://www.facebook.com/barody_ng",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      ),
    },
    {
      name: "Twitter / X",
      handle: "@barody_ng",
      href: "https://x.com/barody_ng",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      handle: "@barody_ng",
      href: "https://www.instagram.com/barody_ng",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      handle: "Barody Consult",
      href: "https://www.linkedin.com/company/barony-consult",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
  ];

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2.5">
        {socials.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.name} (${item.handle})`}
            title={`${item.name} — ${item.handle}`}
            className="w-10 h-10 rounded-xl bg-slateDark-800/90 border border-champagne-500/30 text-champagne-300 hover:bg-gradient-to-br hover:from-champagne-300 hover:to-champagne-600 hover:text-slateDark-950 flex items-center justify-center transition-all"
          >
            {item.icon}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-4 space-y-3 border border-champagne-500/25">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
          Official Social Channels
        </p>
        <span className="text-xs font-bold text-champagne-300">@barody_ng</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {socials.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.name} — ${item.handle}`}
            className="px-3 py-2.5 rounded-xl bg-slateDark-950/90 border border-white/10 hover:border-champagne-400/60 text-slate-200 hover:text-champagne-300 flex items-center gap-2.5 transition-all group"
          >
            <span className="w-8 h-8 rounded-lg bg-champagne-500/15 border border-champagne-500/30 text-champagne-300 group-hover:bg-gradient-to-br group-hover:from-champagne-300 group-hover:to-champagne-600 group-hover:text-slateDark-950 flex items-center justify-center shrink-0 transition-all">
              {item.icon}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{item.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{item.handle}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
