import type { Metadata, Viewport } from "next";
import "@fontsource/fraunces/600";
import "@fontsource/fraunces/600-italic";
import "@fontsource/fraunces/700";
import "@fontsource/manrope/400";
import "@fontsource/manrope/500";
import "@fontsource/manrope/600";
import "@fontsource/manrope/700";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Data Analyst and Team Lead, Data Analytics`, template: `%s · ${site.name}` },
  description:
    "Tinuola Odeyemi is a data analyst and Team Lead, Data Analytics in Abuja. Power BI dashboards, reporting and data quality, recognised by the Titans of Tech Africa Awards and the Nigeria Technology Awards.",
  openGraph: { type: "website", siteName: site.name, locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0B1D3A" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.role,
  worksFor: { "@type": "Organization", name: "Waterfield Exploration" },
  address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Ilorin" },
  email: `mailto:${site.email}`,
  url: site.url,
  award: [
    "Emerging Data Analyst of the Year 2025, Titans of Tech Africa Awards",
    "Most Promising Data Analytics Professional of the Year 2024, Nigeria Technology Awards",
  ],
  knowsAbout: ["Data analysis", "Business intelligence", "Power BI", "SQL", "Microsoft Excel", "Tableau", "Data validation"],
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <a href="#main" className="sr-only z-[100] rounded-full bg-amber px-4 py-2 font-bold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <CtaBanner />
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
