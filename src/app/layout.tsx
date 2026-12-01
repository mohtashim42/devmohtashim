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
  title: "Muhammad Mohtashim — Software Engineer",
  description:
    "Software Engineer specializing in scalable enterprise web/mobile systems, dual-topology real-time architectures (LiveKit WebRTC, Redis), and multi-agent AI copilots.",
  keywords: [
    "Muhammad Mohtashim",
    "Software Engineer",
    "Full Stack Engineer",
    "AI Engineer",
    "RajcoTalk",
    "Rajco Copilot",
    "Next.js",
    "React Native",
    "Electron",
    "FastAPI",
    "LiveKit WebRTC",
    "Multi-Agent AI",
    "Oracle DB",
    "Gujranwala",
    "Sialkot",
    "Pakistan",
  ],
  authors: [{ name: "Muhammad Mohtashim" }],
  openGraph: {
    title: "Muhammad Mohtashim — Software Engineer",
    description:
      "Software Engineer building air-gapped & cloud enterprise systems, WebRTC pipelines, and autonomous multi-agent AI platforms.",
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
