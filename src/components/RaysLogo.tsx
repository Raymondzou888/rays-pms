"use client";

import React from "react";
import Image from "next/image";

/**
 * Rays PMS brand logo — uses the official uploaded logo images.
 * - logo-icon.png: R crown emblem only (for navbars, small contexts)
 * - logo.png: Full logo with "RAYS PMS" text (for hero, login, large displays)
 */

/** Icon-only logo (R crown emblem) — for navbars, footers, small displays */
export function RaysLogoIcon({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/logo-icon.png"
      alt="Rays PMS"
      width={size}
      height={size}
      className={`object-contain ${className}`}
      priority
    />
  );
}

/** Full brand logo with "RAYS PMS" text — for hero sections, login, large displays */
export function RaysLogoFull({ height = 160, className = "" }: { height?: number; className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="Rays PMS — Hotel Management System"
      width={Math.round(height * 1.5)}
      height={height}
      className={`object-contain ${className}`}
      priority
    />
  );
}

/** Rays PMS text mark for use alongside the icon */
export function RaysLogoText({ className = "" }: { className?: string }) {
  return (
    <span className={`font-bold tracking-tight ${className}`}>
      <span className="text-gray-800 dark:text-gray-100">Rays</span>
      <span className="text-[#D4AF37] ml-1">PMS</span>
    </span>
  );
}

/** Full logo: icon + text */
export default function RaysLogo({
  size = 32,
  showText = true,
  textClassName = "text-lg",
  className = "",
}: {
  size?: number;
  showText?: boolean;
  textClassName?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <RaysLogoIcon size={size} />
      {showText && <RaysLogoText className={textClassName} />}
    </div>
  );
}
