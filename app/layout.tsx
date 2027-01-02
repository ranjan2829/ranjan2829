import { site } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";
import React from "react";

const text = Geist({ subsets: ["latin"], variable: "--face-text", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--face-serif", display: "swap" });

const SITE = "https://heyranjan.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Ranjan, AI Infrastructure & Full-Stack Engineer",
    template: "%s · Ranjan",
  },
  description:
    "Ranjan is a Lead AI Infrastructure & Full-Stack Engineer building the AI layer of a FINRA-regulated firm managing $5B in client assets: Model Context Protocol, agent execution safety, and on-chain execution.",
  keywords: [
    "Ranjan",
    "AI Infrastructure Engineer",
    "Model Context Protocol",
    "MCP",
    "AI agents",
    "LLM orchestration",
    "Agent execution safety",
    "Web3",
    "Full-Stack Engineer",
    "Next.js",
    "FastAPI",
    "NestJS",
    "Fintech",
    "FINRA",
    "Trading agents",
  ],
  authors: [{ name: "Ranjan", url: SITE }],
  creator: "Ranjan",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE,
    siteName: "Ranjan",
    title: "Ranjan, AI Infrastructure & Full-Stack Engineer",
    description:
      "Building the AI layer of a FINRA-regulated firm managing $5B in client assets: Model Context Protocol, agent execution safety, and on-chain execution.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ranjan, AI Infrastructure & Full-Stack Engineer",
    description:
      "Building the AI layer of a FINRA-regulated firm managing $5B in client assets: Model Context Protocol, agent execution safety, and on-chain execution.",
    creator: "@manofsteel3129",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f6f2ea",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ranjan",
  url: SITE,
  jobTitle: "AI Infrastructure Engineer",
  email: `mailto:${site.email}`,
  sameAs: [
    "https://github.com/ranjan2829",
    "https://www.linkedin.com/in/ranjan2829/",
    "https://leetcode.com/u/ranjanshitole/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${text.variable} ${serif.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
