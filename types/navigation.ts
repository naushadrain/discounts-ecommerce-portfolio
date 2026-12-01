export type NavigationIcon = "globe" | "smartphone" | "code" | "cart" | "plug" | "design" | "sparkles" | "check" | "cloud" | "shield" | "messages" | "settings" | "video" | "hospital" | "files" | "pill" | "flask" | "building" | "boxes" | "store" | "truck" | "heart" | "school" | "landmark" | "plane" | "factory" | "briefcase" | "handshake";

export interface NavigationLink {
  label: string;
  href: string;
  description?: string;
  icon?: NavigationIcon;
  fallback?: true;
}

export interface NavigationGroup {
  title?: string;
  links: readonly NavigationLink[];
}

export interface NavigationMenu {
  id: string;
  label: string;
  groups: readonly NavigationGroup[];
  overview?: NavigationLink;
  featured?: NavigationLink;
}

export type NavigationItem = NavigationLink | NavigationMenu;

export type SocialPlatform = "linkedin" | "facebook" | "instagram" | "youtube" | "github";
