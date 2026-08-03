import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "IronVault Fitness — Premium Members-Only Gym",
  description:
    "IronVault Fitness is a world-class, members-only gym offering elite training programs, expert coaching, and state-of-the-art facilities. Transform your body. Elevate your lifestyle.",
  keywords: [
    "premium gym",
    "luxury fitness",
    "personal training",
    "elite fitness club",
    "IronVault",
    "strength training",
    "body transformation",
  ],
  openGraph: {
    title: "IronVault Fitness — Premium Members-Only Gym",
    description:
      "Transform your body. Elevate your lifestyle. IronVault Fitness offers world-class training and exclusive facilities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
