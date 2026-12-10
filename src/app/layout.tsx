import { InlineScript } from "@/components/custom/inline-script";
import Layout from "@/components/custom/layout";
import { ThemeProvider } from "@/components/custom/theme-provider";
import { WebVitals } from "@/components/custom/web-vitals";
import { Toaster } from "@/components/ui/sonner";
import settings from "@/lib/settings";
import { localeBootstrapScript } from "@/lib/i18n";
import { themeColors, themeStyles } from "@/lib/theme";
import { GoogleAnalytics } from "@next/third-parties/google";
import { GeistMono } from "geist/font/mono";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./portfolio.css";

// Inter's variable build keeps every OpenType feature (cv05, cv11, ss03, tnum,
// zero, case…) that the Google Fonts subset drops.
const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const themeBootstrapScript = `(function(){try{var m=document.cookie.match(/(?:^|; )theme=([^;]*)/);var t=m?decodeURIComponent(m[1]):null;var v=t==="light"||t==="dark"||t==="system"?t:"system";var r=v==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):v;var e=document.documentElement;e.classList.remove("light","dark");e.classList.add(r);e.style.colorScheme=r}catch(e){}})()`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light.background },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark.background },
  ],
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(settings.url),
  title: {
    default: `${settings.name} — ${settings.title}`,
    template: `%s | ${settings.name}`,
  },
  description: settings.seo.description,
  applicationName: settings.name,
  authors: [{ name: settings.name, url: settings.url }],
  creator: settings.name,
  publisher: settings.name,
  keywords: settings.keywords,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/rss.xml", title: `${settings.name} RSS` }],
    },
  },
  openGraph: {
    type: "website",
    locale: settings.seo.ogLocale,
    url: settings.url,
    siteName: settings.name,
    title: `${settings.name} — ${settings.title}`,
    description: settings.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    creator: `@${settings.slug}`,
    title: `${settings.name} — ${settings.title}`,
    description: settings.seo.description,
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
  verification: {
    google: settings.seo.googleSiteVerification,
    other: settings.seo.ahrefsSiteVerification
      ? { "ahrefs-site-verification": settings.seo.ahrefsSiteVerification }
      : undefined,
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: settings.name,
        url: settings.url,
        description: settings.seo.description,
      },
      {
        "@type": "Person",
        name: settings.name,
        url: settings.url,
        image: new URL(settings.image, settings.url).toString(),
        sameAs: settings.social
          .filter(({ path }) => path.startsWith("http"))
          .map(({ path }) => path),
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${GeistMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <style id="site-theme">{themeStyles}</style>
        <InlineScript html={themeBootstrapScript} />
        <InlineScript html={localeBootstrapScript} />
      </head>
      <body className="flex min-h-full flex-col bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <Layout>{children}</Layout>
          <WebVitals
            endpoint={settings.analytics.webVitalsEndpoint}
            googleAnalyticsId={settings.analytics.googleAnalyticsId}
          />
          <Toaster />
        </ThemeProvider>
      </body>
      {settings.analytics.googleAnalyticsId && (
        <GoogleAnalytics gaId={settings.analytics.googleAnalyticsId} />
      )}
    </html>
  );
}
