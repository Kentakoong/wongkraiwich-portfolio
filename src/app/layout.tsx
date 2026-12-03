import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Head from "next/head";
import { ThemeProvider } from "next-themes";

import { GridLines } from "@/components/decor/GridLines";
import { Footer } from "@/layouts/Footer";
import { Navbar } from "@/layouts/Navbar";
import { AppleMusicProvider } from "@/providers/AppleMusicProvider";
import { TanstackQueryProvider } from "@/providers/TanstackQueryProvider";
import "./globals.css";

// Geist is the fallback; Apple devices resolve to SF via the system stack in globals.css
const geist = Geist({ subsets: ["latin"], variable: "--font-body" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-code" });

export const metadata: Metadata = {
  metadataBase: new URL("https://wongkraiwich.dev"),
  openGraph: {
    siteName: "Wongkraiwich Chuenchomphu",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: "index, follow",
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
    shortcut: [
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
  },
  applicationName: "Wongkraiwich Chuenchomphu",
  appleWebApp: {
    title: "Wongkraiwich Chuenchomphu",
    statusBarStyle: "default",
    capable: true,
  },
  title: "Wongkraiwich Chuenchomphu",
  description:
    "Frontend engineer building typed, fast interfaces in React and Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${geist.variable} ${geistMono.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <Head>
        <script
          async
          data-web-components
          src="https://js-cdn.music.apple.com/musickit/v3/musickit.js"
        />
      </Head>
      <body className="antialiased">
        <TanstackQueryProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <AppleMusicProvider>
              <GridLines />
              <div className="relative flex min-h-dvh flex-col">
                <Navbar />
                <div className="flex-1">{children}</div>
                <Footer />
              </div>
            </AppleMusicProvider>
          </ThemeProvider>
        </TanstackQueryProvider>
      </body>
    </html>
  );
}
