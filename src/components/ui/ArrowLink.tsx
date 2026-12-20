import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type ArrowLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "children"
> & {
  href: string;
  children: ReactNode;
  /** Dark-section styling. */
  tone?: "ink" | "light";
  external?: boolean;
  icon?: LucideIcon;
};

/** Inline text link with an underline and a nudging arrow. */
export function ArrowLink({
  href,
  children,
  tone = "ink",
  external = false,
  icon: Icon = external ? ArrowUpRight : undefined,
  className,
  ...rest
}: ArrowLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "text-link group inline-flex items-center gap-1.5 text-[0.9375rem] font-medium tracking-[-0.01em] transition-colors duration-200",
        tone === "light"
          ? "text-night-ink hover:text-accent-bright"
          : "text-ink hover:text-accent",
        className,
      )}
      {...rest}
    >
      {children}
      {Icon ? (
        <Icon
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 transition-transform duration-200 ease-out",
            external
              ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              : "group-hover:translate-x-0.5",
          )}
        />
      ) : null}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
