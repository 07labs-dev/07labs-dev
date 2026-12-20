export type NavLink = {
  label: string;
  /** Hash routes are prefixed with "/" so they also work from the 404 page. */
  href: string;
  sectionId: string;
};

export type SiteConfig = {
  name: string;
  description: string;
  domain: string;
  url: string;
  githubUrl: string;
  githubLabel: string;
  /**
   * Direct contact address. Left empty until an official mailbox is ready:
   * the contact section shows a clean placeholder while this is null, and
   * switches to email links automatically once a value is set.
   */
  contactEmail: string | null;
};

export const siteConfig: SiteConfig = {
  name: "07Labs",
  description:
    "An independent software company building thoughtfully engineered products for the web, developer tools, and AI.",
  domain: "07labs.online",
  url: "https://07labs.online",
  githubUrl: "https://github.com/07labs-dev",
  githubLabel: "github.com/07labs-dev",
  contactEmail: null,
};

export const navigation: readonly NavLink[] = [
  { label: "Home", href: "/#top", sectionId: "top" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Products", href: "/#products", sectionId: "products" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

/** Builds a mailto link when a contact address is configured. */
export function buildMailto(subject?: string): string | null {
  if (!siteConfig.contactEmail) return null;
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${siteConfig.contactEmail}${query}`;
}
