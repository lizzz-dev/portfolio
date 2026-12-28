import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5F0E8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-liz-2587.vercel.app"),
  title: "Leeza Nawaz — Full-Stack AI Developer",
  description:
    "Full-stack web apps and applied AI tools — from U.S. FDA export compliance to vision-based ingredient auditing. 7th-semester BS IT student & Pak Angels Cohort 11 Top Performer based in Sialkot, Pakistan.",
  keywords: [
    "Leeza Nawaz",
    "Full-Stack AI Developer",
    "Applied AI",
    "Next.js",
    "FastAPI",
    "RAG",
    "Multi-Agent Systems",
    "Sialkot Pakistan",
    "Pak Angels",
    "Export Ready",
    "TaqwaLens",
    "RescueAI",
    "MindBridge-RAG",
    "Kroma Roasters",
  ],
  authors: [{ name: "Leeza Nawaz", url: "https://github.com/lizzz-dev" }],
  creator: "Leeza Nawaz",
  openGraph: {
    title: "Leeza Nawaz — Full-Stack AI Developer",
    description:
      "Full-stack web apps and applied AI tools — from U.S. FDA export compliance to vision-based ingredient auditing.",
    type: "website",
    locale: "en_US",
    siteName: "Leeza Nawaz",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leeza Nawaz — Full-Stack AI Developer",
    description:
      "7th-semester BS IT student & Pak Angels Cohort 11 Top Performer building end to end across frontend, APIs, databases, and applied AI.",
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
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-paper text-espresso font-sans antialiased selection:bg-espresso selection:text-paper">
        {children}
      </body>
    </html>
  );
}
