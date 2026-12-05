import type { Metadata } from "next";
import { contactLinks, safeSocialUrl } from "./contact-links";

export const siteUrl = "https://www.kaviarasu.studio/";
export const siteName = "Kaviarasu";
export const siteTitle = "Kaviarasu | Professional Video Editor";
export const siteDescription = "Kaviarasu is a professional video editor creating cinematic videos, YouTube content, reels, and social media videos for brands, agencies, and creators.";

export function isIndexableDeployment(): boolean {
  return process.env.NODE_ENV === "production" &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
}

export const pages = ["/", "/work", "/about", "/ai-technology", "/services", "/contact"] as const;

const xHandle = /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/([\w]{1,15})\/?$/i.exec(safeSocialUrl(contactLinks.x) ?? "")?.[1];

export function pageMetadata(path: (typeof pages)[number], title: string, description: string): Metadata {
  const url = new URL(path, siteUrl).href;
  const home = path === "/";
  const socialTitle = home ? title : `${title} | ${siteName}`;
  const previewAlt = "Kaviarasu’s video editing portfolio, illustrated with a clapperboard";
  return {
    title: home ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName,
      title: socialTitle,
      description,
      url,
      ...(home && { images: [{ url: new URL("opengraph-image.png", siteUrl), width: 1200, height: 630, alt: previewAlt }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      ...(xHandle && { creator: `@${xHandle}` }),
      ...(home && { images: [{ url: new URL("twitter-image.png", siteUrl), alt: previewAlt }] }),
    },
  };
}

const personId = `${siteUrl}#creator`;
const websiteId = `${siteUrl}#website`;
const fiverr = safeSocialUrl(contactLinks.fiverr);
// Fiverr short links can point to gigs and do not identify a seller profile.
const fiverrProfile = fiverr && /^https:\/\/(?:www\.)?fiverr\.com\/[\w-]+\/?$/i.test(fiverr) ? fiverr : null;
const sameAs = [...new Set([
  safeSocialUrl(contactLinks.instagram),
  safeSocialUrl(contactLinks.linkedin),
  safeSocialUrl(contactLinks.youtube),
  fiverrProfile,
  safeSocialUrl(contactLinks.telegram),
  safeSocialUrl(contactLinks.x),
  safeSocialUrl(contactLinks.github),
].filter(Boolean))];

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: siteName,
      jobTitle: "Video Editor",
      url: siteUrl,
      description: siteDescription,
      knowsAbout: ["Video Editing", "Adobe Premiere Pro", "Adobe After Effects", "Motion Graphics", "Sound Design", "Commercial Video Production"],
      ...(sameAs.length > 0 && { sameAs }),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: siteName,
      alternateName: "Kaviarasu Portfolio",
      url: siteUrl,
      description: siteDescription,
      author: { "@id": personId },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}#webpage`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      inLanguage: "en-IN",
    },
  ],
};
