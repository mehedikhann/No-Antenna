import type { Metadata } from "next";
import "./globals.css";
import WhatsAppWidget from "./whatsapp-widget";
import Analytics from "./analytics";

const siteUrl = "https://www.noantenna.com";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "No Antenna",
      alternateName: ["NoAntenna", "noantenna.com"],
      url: siteUrl,
      logo: `${siteUrl}/no-antenna-mark.png`,
      description: "No Antenna develops custom software, SaaS products, premium websites, web and mobile apps, games, and animated content, and offers staff augmentation for businesses in Bangladesh and beyond.",
      email: "contact@noantenna.com",
      telephone: "+8801886500133",
      sameAs: [
        "https://www.linkedin.com/company/noantenna/",
        "https://web.facebook.com/noantenna1/",
        "https://www.instagram.com/no.antenna",
        "https://clutch.co/profile/no-antenna",
        "https://www.goodfirms.co/company/no-antenna",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#localbusiness`,
      name: "No Antenna",
      url: siteUrl,
      image: `${siteUrl}/og-image.png`,
      logo: `${siteUrl}/no-antenna-mark.png`,
      description: "No Antenna is a software development company based in Dhaka, Bangladesh. It builds custom software, SaaS products, websites, web and mobile apps, games, and animated content, and provides staff augmentation.",
      email: "contact@noantenna.com",
      telephone: "+8801886500133",
      priceRange: "$500-$10000",
      currenciesAccepted: "USD",
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      areaServed: [
        { "@type": "City", name: "Dhaka" },
        { "@type": "Country", name: "Bangladesh" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "19:00",
        },
      ],
      sameAs: [
        "https://www.linkedin.com/company/noantenna/",
        "https://web.facebook.com/noantenna1/",
        "https://www.instagram.com/no.antenna",
        "https://clutch.co/profile/no-antenna",
        "https://www.goodfirms.co/company/no-antenna",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "No Antenna",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  title: "No Antenna | Software Development Company, Dhaka, Bangladesh",
  description: "No Antenna is a software development company in Dhaka, Bangladesh. Custom software, SaaS, websites, web and mobile apps, games and staff augmentation.",
  openGraph: {
    siteName: "No Antenna",
    url: siteUrl,
    locale: "en",
    title: "No Antenna | Software built for what comes next",
    description: "Custom software, SaaS, premium websites, web and mobile applications, game development, animated content, and staff augmentation.",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "No Antenna | Software Development Company, Dhaka, Bangladesh",
    description: "Custom software, SaaS, premium websites, web and mobile applications, game development, animated content, and staff augmentation from Dhaka, Bangladesh.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/no-antenna-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }} />
        {children}<WhatsAppWidget /><Analytics />
      </body>
    </html>
  );
}
