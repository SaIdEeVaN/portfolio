import "./globals.css";
import localFont from "next/font/local";
import Footer from "./components/Footer";
import InitialLoader from "./components/InitialLoader";
import MotionLayer from "./components/MotionLayer";
import MotionPreferences from "./components/MotionPreferences";
import Navbar from "./components/Navbar";
import { PageTransitionProvider } from "./components/PageTransition";
import { DEFAULT_MOTION, DEFAULT_PALETTE, PREFERENCES_SCRIPT } from "./lib/preferences";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, SOCIAL_IMAGE } from "./lib/site";
import type { Metadata, Viewport } from "next";

const displayFont = localFont({
  src: "./fonts/archivo-black-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-archivo-black",
});

const bodyFont = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
});

const monoFont = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
});

const serifFont = localFont({
  src: "./fonts/instrument-serif-latin-400-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/twitter-image"],
  },
  keywords: [
    "portfolio",
    "DevOps",
    "cybersecurity",
    "Next.js",
    "React",
    "Linux",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F1E8",
};

// Without JavaScript, skip the loader and show content that would otherwise reveal on scroll.
const NO_SCRIPT_STYLES =
  "<style>.loader{display:none!important}.reveal{opacity:1!important;translate:none!important;rotate:none!important}</style>";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    url: SITE_URL,
    sameAs: [
      "https://github.com/SaIdEeVaN",
      "https://linkedin.com/in/bavirisetty-sai-deevan",
    ],
  };

  return (
    <html
      lang="en"
      data-palette={DEFAULT_PALETTE}
      data-motion={DEFAULT_MOTION}
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} ${serifFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_SCRIPT }} />
      </head>
      <body>
        <noscript dangerouslySetInnerHTML={{ __html: NO_SCRIPT_STYLES }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <MotionPreferences>
          <PageTransitionProvider>
            <InitialLoader />
            <MotionLayer />
            <Navbar />
            <main id="content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </PageTransitionProvider>
        </MotionPreferences>
      </body>
    </html>
  );
}
