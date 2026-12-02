import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

// Runs before paint so the saved / system theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

export const metadata: Metadata = {
 metadataBase: new URL('https://arundodamani.tech'),
alternates: {
    canonical: '/',
  },
  title: {
    default: "Arun | Full Stack Developer",
    template: "%s | Arun",
  },

  description:
    "Portfolio of Arun, MCA student and aspiring full stack developer showcasing projects, hackathons, cloud engineering, and AI-powered applications.",

  keywords: [
    "Arun Dodamani",
    "Full Stack Developer",
    "Python Developer",
    "Next.js Developer",
    "Portfolio Website",
    "MCA Student",
    "Hackathon Finalist",
    "Cloud Developer",
    "AI Developer",
  ],

  authors: [{ name: "Arun" }],
  creator: "Arun",

  openGraph: {
    title: "Arun | Full Stack Developer",
    description:
      "Developer portfolio showcasing projects, hackathons, and engineering work.",
    url: "https://arundodamani.tech",
    siteName: "Arun Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Arun Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Arun | Full Stack Developer",
    description: "Developer portfolio of Arun.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${serif.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}