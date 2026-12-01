import { BriefcaseBusiness, Camera, GitFork, Play, Users } from "lucide-react";
import { site } from "@/config/site";
import type { SocialPlatform } from "@/types/navigation";

const platforms = {
  linkedin: { label: "LinkedIn", Icon: BriefcaseBusiness, domain: "linkedin.com" },
  facebook: { label: "Facebook", Icon: Users, domain: "facebook.com" },
  instagram: { label: "Instagram", Icon: Camera, domain: "instagram.com" },
  youtube: { label: "YouTube", Icon: Play, domain: "youtube.com" },
  github: { label: "GitHub", Icon: GitFork, domain: "github.com" },
};

export function getSocialLinks(exclude: readonly SocialPlatform[] = []) {
  return site.socialLinks.filter(({ platform, href }) => {
    if (exclude.includes(platform)) return false;
    try {
      const url = new URL(href);
      const { domain } = platforms[platform];
      return url.protocol === "https:" && !url.username && !url.password
        && (url.hostname === domain || url.hostname.endsWith("." + domain));
    } catch {
      return false;
    }
  });
}

export function SocialLinks({ exclude }: { exclude?: readonly SocialPlatform[] }) {
  const links = getSocialLinks(exclude);
  if (!links.length) return null;

  return (
    <ul aria-label="Social media" className="flex flex-wrap gap-2">
      {links.map(({ platform, href }) => {
        const { Icon, label } = platforms[platform];
        return (
          <li key={platform}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="grid size-11 place-items-center rounded-md border border-current/20 hover:bg-current/10">
              <Icon aria-hidden="true" size={17} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
