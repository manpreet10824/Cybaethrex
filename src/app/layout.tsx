import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MotionProfileProvider } from "@/components/motion/MotionProfile";
import {
  ThemeProvider,
  THEME_SCRIPT,
} from "@/components/theme/ThemeProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ConsentBanner } from "@/components/layout/ConsentBanner";
import { PageTransition } from "@/components/layout/PageTransition";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Display face. The logo wordmark is a heavy, wide grotesque, so headlines use
 * a grotesque with the same structural confidence rather than a neutral UI sans.
 */
/**
 * Loaded as the variable font, not as static instances. Naming explicit
 * weights here would ship 500/600/700 as separate files with no `wght` axis,
 * and any font-variation-settings animation would silently do nothing.
 */
const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Site-wide defaults only. Canonical, og:url, og:title and og:description are
 * deliberately absent: every page sets its own through pageMetadata() in
 * src/lib/seo.ts, so no page can inherit the homepage's URL or copy.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    // Page-level titles already carry the brand, so they pass through as-is.
    template: "%s",
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/** Browser chrome colour follows the theme the visitor has chosen. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
    { media: "(prefers-color-scheme: light)", color: "#f8f8f9" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // the pre-paint script stamps data-theme before React hydrates
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        {/* resolves the theme before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <ThemeProvider>
          <MotionProfileProvider>
            <div className="grain" aria-hidden />
            <SmoothScroll />
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded focus:bg-signal focus:px-4 focus:py-2 focus:text-[13px] focus:text-[var(--on-signal)]"
            >
              Skip to content
            </a>
            <Nav />
            <PageTransition>
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer />
            </PageTransition>
            <ConsentBanner />
          </MotionProfileProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
