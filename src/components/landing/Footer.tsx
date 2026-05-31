"use client";
import React from "react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neural-primary to-quantum-primary flex items-center justify-center">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-lg font-bold">
                <span className="gradient-text-neural">LUXAR</span>
                <span className="text-white/60 ml-1 font-light">AI</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              The operating system for the future of intelligence.
              Autonomous enterprise intelligence powered by AI.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2.5">
              {["Research Engine", "Agent System", "Knowledge Graph", "Memory Architecture", "Enterprise Intelligence"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-500 hover:text-neural-light transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5">
              {["About", "Blog", "Careers", "Contact", "Press"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-500 hover:text-neural-light transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {["Privacy Policy", "Terms of Service", "Security", "GDPR", "SOC-2"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-500 hover:text-neural-light transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {currentYear} LUXAR AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["GitHub", "Twitter", "LinkedIn", "Discord"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-slate-600 hover:text-neural-light transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
