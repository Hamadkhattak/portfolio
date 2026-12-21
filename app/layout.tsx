import type { Metadata } from "next";
import { JetBrains_Mono, Syne } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getSiteUrl, SITE_CONFIG } from "@/data/portfolio";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — Full-Stack Developer (Next.js, Node.js, AI & SEO)`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.bio,
  keywords: [
    "Hammad Khattak",
    "Full-Stack Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Technical SEO",
    "AI Integration",
    "RAG",
    "FAISS",
    "Islamabad",
    "COMSATS University",
    "Portfolio",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.github }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${SITE_CONFIG.name} Portfolio`,
    title: `${SITE_CONFIG.name} — Full-Stack Developer`,
    description: SITE_CONFIG.bio,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Full-Stack Developer`,
    description: SITE_CONFIG.bio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    url: siteUrl,
    email: `mailto:${SITE_CONFIG.email}`,
    jobTitle: "Full-Stack Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SITE_CONFIG.education.institution,
    },
    sameAs: [SITE_CONFIG.github],
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Docker",
      "Selenium WebDriver",
      "FAISS",
      "RAG",
      "Technical SEO",
    ],
  };

  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${syne.variable} dark`}
    >
      <body className="min-h-screen bg-[#0a0a0b] font-mono text-[#e8e8f0] antialiased scanlines flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
