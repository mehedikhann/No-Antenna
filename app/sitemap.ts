import type { MetadataRoute } from "next";

const siteUrl = "https://www.noantenna.com";

// lastModified is set only where the date is known. Add new pages here when they are published.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/custom-software-development`, lastModified: "2026-12-02" },
    { url: `${siteUrl}/saas-development`, lastModified: "2026-12-02" },
    { url: `${siteUrl}/staff-augmentation`, lastModified: "2026-12-09" },
    { url: `${siteUrl}/premium-website-development`, lastModified: "2026-12-02" },
    { url: `${siteUrl}/game-development`, lastModified: "2026-12-02" },
    { url: `${siteUrl}/animated-content-development`, lastModified: "2026-12-02" },
    { url: `${siteUrl}/web-and-mobile-app-development` },
    { url: `${siteUrl}/work/athlo-club` },
    { url: `${siteUrl}/blog` },
    { url: `${siteUrl}/compare/software-agency-vs-freelancer-vs-in-house`, lastModified: "2026-12-02" },
    { url: `${siteUrl}/blog/custom-software-vs-off-the-shelf-how-to-decide`, lastModified: "2026-12-24" },
    { url: `${siteUrl}/blog/what-is-staff-augmentation-guide-for-software-teams`, lastModified: "2026-12-24" },
    { url: `${siteUrl}/blog/how-to-choose-a-custom-software-development-partner`, lastModified: "2026-12-08" },
    { url: `${siteUrl}/blog/app-development-cost-in-bangladesh`, lastModified: "2026-12-07" },
    { url: `${siteUrl}/blog/saas-mvp-development-what-to-build-first`, lastModified: "2026-12-24" },
    { url: `${siteUrl}/blog/beyond-the-box-custom-software-business-automation`, lastModified: "2026-11-16" },
    { url: `${siteUrl}/careers`, lastModified: "2026-12-28" },
    { url: `${siteUrl}/careers/forward-deployed-engineer`, lastModified: "2026-12-28" },
    { url: `${siteUrl}/careers/business-development-executive`, lastModified: "2026-12-28" },
    { url: `${siteUrl}/privacy` },
    { url: `${siteUrl}/terms` },
  ];
}
