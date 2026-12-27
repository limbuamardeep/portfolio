import type { Metadata } from "next";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://amardeeplimbu.com.np";

export const siteName = "Amardeep Limbu";
export const defaultDescription =
  "Portfolio of Amardeep Limbu, a junior full-stack developer in Kathmandu working across web development, APIs, security, and applied AI.";

export function createMetadata({
  title,
  description,
  path = "/",
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const canonical = new URL(path, siteUrl).toString();
  const fullTitle =
    title === siteName
      ? `${siteName} | Junior Full-Stack Developer`
      : `${title} | ${siteName}`;

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      url: canonical,
      title: fullTitle,
      description,
      siteName,
      locale: "en_US",
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
