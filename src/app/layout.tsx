import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../styles/globals.css";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://williamgalvin.me";
const description =
  "William Galvin is a systems developer working on trading systems, compilers, and performance tooling.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "William Galvin — Systems Developer",
    template: "%s | William Galvin",
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: "William Galvin",
    title: "William Galvin — Systems Developer",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "William Galvin — Systems Developer",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t==="dark");}catch(e){}})();`;

const personSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "William Galvin",
  url: siteUrl,
  jobTitle: "Systems Developer",
  description,
  sameAs: [
    "https://github.com/WilliammGalvin",
    "https://www.linkedin.com/in/william-galvin-ba065b207/",
    "https://medium.com/@williammgalvin",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sheridan College",
  },
  knowsAbout: [
    "Trading systems",
    "Compilers",
    "Programming languages",
    "Performance optimization",
    "C++",
    "Python",
    "Java",
    "Rust",
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <Script
          id="person-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: personSchema }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
