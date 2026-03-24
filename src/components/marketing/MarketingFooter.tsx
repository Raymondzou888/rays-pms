"use client";

import React from "react";
import Link from "next/link";
import { RaysLogoIcon } from "@/components/RaysLogo";
import type { MarketingT } from "@/lib/marketingI18n";

const LANGUAGES = [
  { label: "English", flag: "EN" },
  { label: "中文", flag: "中" },
  { label: "ภาษาไทย", flag: "ไท" },
  { label: "မြန်မာ", flag: "MY" },
];

interface Props {
  t: MarketingT;
}

export default function MarketingFooter({ t }: Props) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#0c1322] to-[#0f172a] text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-8">

          {/* ── Column 1: Brand ── */}
          <div className="lg:pr-4">
            <div className="flex items-center gap-2.5 mb-4">
              <RaysLogoIcon size={34} />
              <span className="font-bold text-lg tracking-tight">
                <span className="text-white">Rays</span>
                <span className="text-[#D4AF37] ml-1">PMS</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              {t("footerTagline")}
            </p>
          </div>

          {/* ── Column 2: Navigation ── */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase text-[11px]">
              {t("footerNav")}
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: t("navHome") },
                { href: "/features", label: t("navFeatures") },
                { href: "/about", label: t("navAbout") },
                { href: "/contact", label: t("navContact") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#D4AF37] transition-colors duration-200 flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-[#D4AF37]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Languages ── */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase text-[11px]">
              {t("footerLanguages")}
            </h4>
            <ul className="space-y-2.5">
              {LANGUAGES.map((lang) => (
                <li key={lang.flag} className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="text-[10px] font-bold text-gray-500 bg-gray-800 rounded px-1.5 py-0.5 min-w-[24px] text-center">
                    {lang.flag}
                  </span>
                  {lang.label}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 4: Contact ── */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase text-[11px]">
              {t("footerContact")}
            </h4>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">
              {t("footerContactDesc")}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {t("footerContactBtn")}
            </Link>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="mt-12 pt-6 border-t border-gray-800/60">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-gray-500">
              {t("footerCopyright").replace("{year}", String(year))}
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-600">
              <span>{t("footerVersion")}</span>
              <span className="w-1 h-1 rounded-full bg-gray-700" />
              <span>{t("footerBuiltBy")}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
