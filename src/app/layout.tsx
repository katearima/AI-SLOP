import type { Metadata, Viewport } from "next";
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono, Atkinson_Hyperlegible_Next } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Backdrop } from "@/components/learn/Backdrop";
import { Footer } from "@/components/layout/Footer";
import { PREFS_SCRIPT } from "@/components/layout/prefs-script";
import "./globals.css";

const display = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const sans = IBM_Plex_Sans({ variable: "--font-plex-sans", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const mono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const legible = Atkinson_Hyperlegible_Next({ variable: "--font-atkinson", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "AI Reality Lab — Understand AI. Question AI. Explore its future.", template: "%s · AI Reality Lab" },
  description:
    "An interactive platform for AI literacy: realistic scenarios, consequential decisions, documented incidents and possible futures of artificial intelligence.",
  applicationName: "AI Reality Lab",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f5f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0e13" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable} ${legible.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="relative isolate flex-1">
          <Backdrop />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
