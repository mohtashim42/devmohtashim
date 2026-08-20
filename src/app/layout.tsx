import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Mohtashim — Full Stack & AI Engineer",
  description:
    "Full Stack & AI Engineer with 3+ years of experience shipping 15+ production e-commerce platforms, SaaS microservices, and multi-LLM AI systems.",
  keywords: [
    "Muhammad Mohtashim",
    "Full Stack Engineer",
    "AI Engineer",
    "Next.js Developer",
    "React Native",
    "FastAPI",
    "MERN Stack",
    "E-Commerce Developer",
    "Multi-LLM",
    "Gujranwala",
    "Pakistan",
  ],
  authors: [{ name: "Muhammad Mohtashim" }],
  openGraph: {
    title: "Muhammad Mohtashim — Full Stack & AI Engineer",
    description:
      "Full Stack & AI Engineer shipping production e-commerce platforms, enterprise microservices, and multi-model AI integrations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
