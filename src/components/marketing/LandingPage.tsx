"use client";

import React from "react";
import Link from "next/link";
import { RaysLogoFull } from "@/components/RaysLogo";
import MarketingNavbar from "./MarketingNavbar";
import MarketingFooter from "./MarketingFooter";
import { useMarketingI18n } from "@/lib/marketingI18n";

/* ─── Icon SVG paths ─── */
const FEAT_ICONS = {
  booking: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  calendar: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  checkin: "M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1",
  housekeeping: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
  maintenance: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
  chat: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
};

const WHY_ICONS = {
  easy: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  fast: "M13 10V3L4 14h7v7l9-11h-7z",
  realtime: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  device: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  designed: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
};

function Icon({ d, className = "w-6 h-6" }: { d: string; className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={d} />
    </svg>
  );
}

export default function LandingPage() {
  const { locale, setLocale, t } = useMarketingI18n();

  const features = [
    { icon: FEAT_ICONS.booking, title: t("featBookingTitle"), desc: t("featBookingDesc") },
    { icon: FEAT_ICONS.calendar, title: t("featCalendarTitle"), desc: t("featCalendarDesc") },
    { icon: FEAT_ICONS.checkin, title: t("featCheckinTitle"), desc: t("featCheckinDesc") },
    { icon: FEAT_ICONS.housekeeping, title: t("featHousekeepingTitle"), desc: t("featHousekeepingDesc") },
    { icon: FEAT_ICONS.maintenance, title: t("featMaintenanceTitle"), desc: t("featMaintenanceDesc") },
    { icon: FEAT_ICONS.chat, title: t("featChatTitle"), desc: t("featChatDesc") },
  ];

  const steps = [
    { num: "1", title: t("howStep1Title"), desc: t("howStep1Desc"), icon: "M12 4v16m8-8H4" },
    { num: "2", title: t("howStep2Title"), desc: t("howStep2Desc"), icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4" },
    { num: "3", title: t("howStep3Title"), desc: t("howStep3Desc"), icon: "M11 16l-4-4m0 0l4-4m-4 4h14" },
    { num: "4", title: t("howStep4Title"), desc: t("howStep4Desc"), icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
    { num: "5", title: t("howStep5Title"), desc: t("howStep5Desc"), icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  ];

  const whyItems = [
    { icon: WHY_ICONS.easy, title: t("whyEasyTitle"), desc: t("whyEasyDesc") },
    { icon: WHY_ICONS.fast, title: t("whyFastTitle"), desc: t("whyFastDesc") },
    { icon: WHY_ICONS.realtime, title: t("whyRealtimeTitle"), desc: t("whyRealtimeDesc") },
    { icon: WHY_ICONS.device, title: t("whyDeviceTitle"), desc: t("whyDeviceDesc") },
    { icon: WHY_ICONS.designed, title: t("whyDesignedTitle"), desc: t("whyDesignedDesc") },
  ];

  return (
    <div className="min-h-screen bg-white">
      <MarketingNavbar locale={locale} setLocale={setLocale} t={t} />

      {/* ════════════════ HERO ════════════════ */}
      <section className="relative pt-24 sm:pt-32 pb-32 sm:pb-40 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.15),transparent_60%)]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          {/* Logo */}
          <div className="flex justify-center mb-2 mkt-fade-in">
            <RaysLogoFull height={140} className="sm:h-[180px] sm:w-[270px] lg:h-[220px] lg:w-[330px]" />
          </div>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed mkt-slide-up-delay">
            {t("heroSubtitle")}
          </p>

          {/* CTA Buttons */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 mkt-slide-up-delay-2">
            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-lg font-bold bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-white hover:from-[#B8860B] hover:to-[#96720A] transition-all shadow-lg hover:shadow-xl hover:shadow-[#D4AF37]/20 active:scale-[0.98]"
            >
              {t("heroStartFree")}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-lg font-semibold text-white border-2 border-gray-500 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all active:scale-[0.98]"
            >
              {t("heroLogin")}
            </Link>
          </div>

          {/* Decorative bottom wave */}
          <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
            <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
              <path d="M0 60V30C240 5 480 0 720 15C960 30 1200 35 1440 20V60H0Z" fill="white" />
            </svg>
          </div>
        </div>
      </section>

      {/* ════════════════ FEATURES ════════════════ */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              {t("featSectionTitle")}
            </h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              {t("featSectionSubtitle")}
            </p>
            <div className="mt-4 w-12 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feat, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 hover:border-[#D4AF37]/30 hover:shadow-xl hover:shadow-[#D4AF37]/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center mb-5 group-hover:bg-[#D4AF37]/20 transition-colors">
                  <Icon d={feat.icon} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feat.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ HOW IT WORKS ════════════════ */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              {t("howTitle")}
            </h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              {t("howSubtitle")}
            </p>
            <div className="mt-4 w-12 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          </div>

          <div className="relative">
            {/* Vertical connector line (desktop) */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-[#D4AF37]/20 -translate-x-1/2" />

            <div className="space-y-8 lg:space-y-12">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className={`relative flex flex-col lg:flex-row items-center gap-6 lg:gap-12 ${
                    i % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Step content */}
                  <div className={`flex-1 ${i % 2 === 1 ? "lg:text-right" : "lg:text-left"}`}>
                    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0">
                          <Icon d={step.icon} className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                      </div>
                      <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Step number circle */}
                  <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-white flex items-center justify-center text-lg font-bold shadow-lg shrink-0 order-first lg:order-none">
                    {step.num}
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ WHY CHOOSE ════════════════ */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              {t("whyTitle")}
            </h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              {t("whySubtitle")}
            </p>
            <div className="mt-4 w-12 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyItems.map((item, i) => (
              <div
                key={i}
                className={`rounded-2xl p-6 sm:p-8 ${
                  i === 0
                    ? "bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white sm:col-span-2 lg:col-span-1"
                    : "bg-gray-50 border border-gray-100"
                }`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                  i === 0 ? "bg-[#D4AF37]/20 text-[#D4AF37]" : "bg-[#D4AF37]/10 text-[#D4AF37]"
                }`}>
                  <Icon d={item.icon} />
                </div>
                <h3 className={`text-lg font-bold mb-2 ${i === 0 ? "text-[#EAC54D]" : "text-gray-900"}`}>
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed ${i === 0 ? "text-gray-300" : "text-gray-500"}`}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ CTA ════════════════ */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,175,55,0.1),transparent_60%)]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t("ctaTitle")}
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            {t("ctaSubtitle")}
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl text-lg font-bold bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-white hover:from-[#B8860B] hover:to-[#96720A] transition-all shadow-lg hover:shadow-xl hover:shadow-[#D4AF37]/20 active:scale-[0.98]"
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
