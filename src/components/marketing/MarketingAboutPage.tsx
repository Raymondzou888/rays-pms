"use client";

import React from "react";
import Link from "next/link";
import { RaysLogoFull } from "@/components/RaysLogo";
import MarketingNavbar from "./MarketingNavbar";
import MarketingFooter from "./MarketingFooter";
import { useMarketingI18n } from "@/lib/marketingI18n";

const WHO_FOR = [
  {
    key: "Hotels",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    color: "bg-blue-50 text-blue-600",
  },
  {
    key: "Guesthouses",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4",
    color: "bg-purple-50 text-purple-600",
  },
  {
    key: "Apartments",
    icon: "M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z",
    color: "bg-green-50 text-green-600",
  },
];

const VISION = [
  { icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", key: "Simplify" },
  { icon: "M13 10V3L4 14h7v7l9-11h-7z", key: "Reduce" },
  { icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6", key: "Grow" },
];

export default function MarketingAboutPage() {
  const { locale, setLocale, t } = useMarketingI18n();

  return (
    <div className="min-h-screen bg-white">
      <MarketingNavbar locale={locale} setLocale={setLocale} t={t} />

      {/* Hero */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 bg-gradient-to-br from-[#0f172a] to-[#1e293b] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_60%)]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-6">
            <RaysLogoFull height={120} className="sm:h-[150px] sm:w-[225px]" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 mkt-slide-up">
            {t("aboutHeroTitle")}
          </h1>
          <p className="text-lg text-gray-400 max-w-xl mx-auto mkt-slide-up-delay">
            {t("aboutHeroSubtitle")}
          </p>
          <div className="mt-4 w-12 h-1 bg-[#D4AF37] mx-auto rounded-full" />
        </div>
      </section>

      {/* What is Rays PMS */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
              {t("aboutWhatTitle")}
            </h2>
            <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              {t("aboutWhatDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* Who is it for */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              {t("aboutWhoTitle")}
            </h2>
            <div className="mt-4 w-12 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          </div>

          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {WHO_FOR.map((item) => {
              const titleKey = `aboutWho${item.key}` as any;
              const descKey = `aboutWho${item.key}Desc` as any;
              return (
                <div
                  key={item.key}
                  className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 hover:shadow-lg hover:border-[#D4AF37]/30 transition-all duration-300 text-center"
                >
                  <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center mx-auto mb-5`}>
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{t(titleKey)}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{t(descKey)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              {t("aboutVisionTitle")}
            </h2>
            <div className="mt-4 w-12 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          </div>

          <div className="space-y-6">
            {VISION.map((v) => {
              const textKey = `aboutVision${v.key}` as any;
              return (
                <div
                  key={v.key}
                  className="flex items-start gap-4 bg-gradient-to-r from-[#0f172a] to-[#1e293b] rounded-2xl p-6 sm:p-8"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={v.icon} />
                    </svg>
                  </div>
                  <p className="text-gray-200 text-base sm:text-lg leading-relaxed">{t(textKey)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0f172a] to-[#1e293b] relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,175,55,0.1),transparent_60%)]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t("ctaTitle")}
          </h2>
          <p className="text-lg text-gray-400 mb-8">{t("ctaSubtitle")}</p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl text-lg font-bold bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-white hover:from-[#B8860B] hover:to-[#96720A] transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            {t("ctaButton")}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      <MarketingFooter t={t} />
    </div>
  );
}
