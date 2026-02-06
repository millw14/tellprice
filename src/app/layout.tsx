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
  title: "TellPrice - The Chart Does What You Say",
  description: "Tell the chart what price you want. For degens who need to cope.",
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/favicon.png',
  },
  openGraph: {
    title: "TellPrice - The Chart Does What You Say",
    description: "Tell the chart what price you want. For degens who need to cope.",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'TellPrice - The chart does what you tell it',
      },
    ],
    type: 'website',
    siteName: 'TellPrice',
  },
  twitter: {
    card: 'summary_large_image',
    title: "TellPrice - The Chart Does What You Say",
    description: "Tell the chart what price you want. For degens who need to cope.",
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
