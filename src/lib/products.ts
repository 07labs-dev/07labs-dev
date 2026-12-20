export type ProductStatus = "In development" | "Beta" | "Live";

export type Product = {
  /** Stable identifier, also used for the row anchor. */
  slug: string;
  name: string;
  category: string;
  status: ProductStatus;
  /** One or two sentences describing what the product does. */
  summary: string;
  /** Optional public URL (product site, repository, or waitlist). */
  href?: string;
};

/**
 * Products published by 07Labs.
 *
 * Empty until names and launch details are finalized. Adding an entry here
 * replaces the "in development" panel on the landing page with the product
 * index automatically — no component changes required.
 *
 * Example:
 * {
 *   slug: "example",
 *   name: "Product name",
 *   category: "Developer tools",
 *   status: "In development",
 *   summary: "What it does and who it is for.",
 * }
 */
export const products: readonly Product[] = [];
