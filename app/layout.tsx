import type { Metadata, Viewport } from "next";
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

// Move viewport to a separate export to fix Next.js warning
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#2563eb',
};

export const metadata: Metadata = {
  title: "Visible - AI Visibility Monitoring & Brand Tracking in ChatGPT, Claude, Gemini",
  description: "Track your brand's visibility across AI models like ChatGPT, Claude, Gemini, and Perplexity. Get real-time AI brand monitoring, LLM mention tracking, and optimization insights to dominate AI search results.",
  keywords: [
    "AI visibility monitoring",
    "LLM brand tracking",
    "ChatGPT brand mentions",
    "Claude brand monitoring",
    "Gemini brand visibility",
    "AI search optimization",
    "Perplexity tracking",
    "AI brand intelligence",
    "LLLM monitoring tools",
    "AI search analytics"
  ],
  authors: [{ name: "Visible AI" }],
  creator: "Visible AI",
  publisher: "Visible AI",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  metadataBase: new URL('https://visible.ai'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://visible.ai',
    title: 'Visible - AI Visibility Monitoring & Brand Tracking',
    description: 'Track your brand across ChatGPT, Claude, Gemini, and other AI models. Get real-time monitoring and optimization insights.',
    siteName: 'Visible AI',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Visible AI - Brand Monitoring in AI Models',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Visible - Track Your Brand in AI Models',
    description: 'Monitor brand visibility across ChatGPT, Claude, Gemini, and other LLMs with real-time tracking',
    site: '@visible_ai',
    creator: '@visible_ai',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Visible - AI Visibility Tracking',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
