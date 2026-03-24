import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rays PMS — Smart Property Management System",
  description: "A modern, all-in-one property management system for hotels, hostels, guesthouses, and serviced apartments.",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
