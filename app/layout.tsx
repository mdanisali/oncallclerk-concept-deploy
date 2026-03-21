import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OnCallClerk — AI Phone Agents for Small Business",
  description:
    "Never miss a call. Your AI receptionist works 24/7, answers instantly, and costs a fraction of a human.",
  keywords: [
    "AI phone agent",
    "virtual receptionist",
    "small business",
    "missed calls",
    "after hours",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://cal.com/fonts/cal-sans/cal-sans.css"
        />
      </head>
      <body
        className={`${inter.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
