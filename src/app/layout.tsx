import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}