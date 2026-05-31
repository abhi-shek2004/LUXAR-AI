import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AssistantChatbot } from "@/components/ui/AssistantChatbot";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LUXAR AI — Autonomous Enterprise Intelligence Operating System",
  description:
    "The operating system for the future of intelligence. Deep research, agentic AI, knowledge graphs, autonomous workflows, and enterprise intelligence — unified in a single cinematic platform.",
  keywords: [
    "AI",
    "Autonomous AI",
    "Enterprise Intelligence",
    "Deep Research",
    "Knowledge Graph",
    "Multi-Agent Systems",
    "AI Operating System",
    "LUXAR AI",
  ],
  openGraph: {
    title: "LUXAR AI — Autonomous Enterprise Intelligence",
    description:
      "The operating system for the future of intelligence. Autonomous AI agents, deep research, and enterprise knowledge — unified.",
    type: "website",
    siteName: "LUXAR AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUXAR AI — Autonomous Enterprise Intelligence",
    description:
      "The operating system for the future of intelligence.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${inter.className} bg-void text-white antialiased`}>
        {children}
        <AssistantChatbot />
      </body>
    </html>
  );
}
