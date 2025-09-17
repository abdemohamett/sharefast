import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sharefast — The fastest way to share videos with clients",
  description:
    "Upload your video, share a link, and your client can watch instantly in the browser. Join the waitlist for early access.",
  metadataBase: new URL("https://sharefast.app"),
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  },
  openGraph: {
    title: "Sharefast — Fast video sharing for clients",
    description:
      "No more emailing giant files or confusing folders. Upload, share, and stream in the browser.",
    url: "https://sharefast.app",
    siteName: "Sharefast",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharefast — Fast video sharing for clients",
    description:
      "Upload, share, and stream videos in the browser. Join the waitlist.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="dark" lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
