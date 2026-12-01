/** Public contact points. Optional, unconfigured destinations remain non-clickable. */
export const contactLinks = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "velmorstudio2025@gmail.com",
  telegram: safeSocialUrl(process.env.NEXT_PUBLIC_TELEGRAM_URL?.trim() ?? "") ?? "https://telegram.me/kavi200121",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ?? "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ?? "",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() ?? "",
  discord: process.env.NEXT_PUBLIC_DISCORD_URL?.trim() ?? "",
  x: process.env.NEXT_PUBLIC_X_URL?.trim() || "https://x.com/kavi4gi3",
  fiverr: process.env.NEXT_PUBLIC_FIVERR_URL?.trim() || process.env.NEXT_PUBLIC_BEHANCE_URL?.trim() || "",
  github: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() ?? "",
};

export function safeSocialUrl(value: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}
