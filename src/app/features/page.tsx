"use client";

import React from "react";
import Link from "next/link";
import MarketingNavbar from "@/components/marketing/MarketingNavbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import { useMarketingI18n } from "@/lib/marketingI18n";

const FEATURES = [
  {
    key: "Calendar" as const,
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
    text: "text-blue-600",
  },
  {
    key: "Booking" as const,
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    color: "from-[#D4AF37] to-[#B8860B]",
    bg: "bg-[#D4AF37]/10",
    text: "text-[#B8860B]",
  },
  {
    key: "Chat" as const,
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
    color: "from-green-500 to-emerald-600",
    bg: "bg-green-50",
    text: "text-green-600",
  },
  {
    key: "Housekeeping" as const,
    icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
    color: "from-purple-500 to-violet-600",
    bg: "bg-purple-50",
    text: "text-purple-600",
  },
  {
    key: "Maintenance" as const,
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
    color: "from-orange-500 to-red-500",
    bg: "bg-orange-50",
    text: "text-orange-600",
  },
];

export default function FeaturesPage() {
  const { locale, setLocale, t } = useMarketingI18n();

  return (
    <div className="min-h-screen bg-white">
      <MarketingNavbar locale={locale} setLocale={setLocale} t={t} />

      {/* Hero */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 bg-gradient-to-br from-[#0f172a] to-[#1e293b] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_60%)]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 mkt-slide-up">
            {t("featuresPageTitle")}
          </h1>
          <p className="text-lg text-gray-400 max-w-xl mx-auto mkt-slide-up-delay">
            {t("featuresPageSubtitle")}
          </p>
          <div className="mt-4 w-12 h-1 bg-[#D4AF37] mx-auto rounded-full" />
        </div>
      </section>

      {/* Feature Details */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
          {FEATURES.map((feat, i) => {
            const titleKey = `featDetail${feat.key}Title` as any;
            const descKey = `featDetail${feat.key}Desc` as any;
            const isReversed = i % 2 === 1;

            return (
              <div
                key={feat.key}
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Visual block */}
                <div className="flex-1 w-full">
                  <div className={`relative rounded-2xl bg-gradient-to-br ${feat.color} p-1`}>
                    <div className="bg-white rounded-xl p-8 sm:p-12 flex items-center justify-center min-h-[200px]">
                      <div className={`w-24 h-24 rounded-2xl ${feat.bg} flex items-center justify-center`}>
                        <svg className={`w-12 h-12 ${feat.text}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={feat.icon} />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4 ${feat.bg} ${feat.text}`}>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feat.icon} />
                    </svg>
                    {t(titleKey)}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                    {t(titleKey)}
                  </h2>
                  <p className="text-gray-500 leading-relaxed text-base sm:text-lg">
                    {t(descKey)}
                  </p>
                </div>
              </div>
            );
          })}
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
