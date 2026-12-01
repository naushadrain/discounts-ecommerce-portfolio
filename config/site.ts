import type { SocialPlatform } from "@/types/navigation";

function getSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
      return undefined;
    }

    const localHosts = ["localhost", "127.0.0.1", "[::1]", "0.0.0.0"];
    const hostname = url.hostname.replace(/\.$/, "");
    const isLocal = localHosts.includes(hostname) || hostname.endsWith(".localhost");
    if (process.env.NODE_ENV === "production" && isLocal) return undefined;

    return new URL(url.origin);
  } catch {
    return undefined;
  }
}

export const site = {
  name: "Discounts Pvt. Ltd.",
  brandName: "Discounts",
  tagline: "Your Vision. Our Technology.",
  description:
    "Discounts Pvt. Ltd. develops healthcare software, e-commerce platforms, web and mobile applications, and custom business systems.",
  url: getSiteUrl(),
  // Pending verified company details.
  contact: { email: null, phone: null, address: null, hours: null } as {
    email: string | null;
    phone: string | null;
    address: string | null;
    hours: string | null;
  },
  socialLinks: [] as { platform: SocialPlatform; href: string }[],
  newsletterEndpoint: process.env.NEXT_PUBLIC_NEWSLETTER_URL?.trim() || null,
  brand: {
    logoPath: "/logos/logo.png",
    faviconPath: "/favicon.png",
  },
};
