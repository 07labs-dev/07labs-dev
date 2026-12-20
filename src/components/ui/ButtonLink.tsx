import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonLinkVariant = "solid" | "outline" | "light" | "light-outline";

type ButtonLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "children"
> & {
  href: string;
  children: ReactNode;
  variant?: ButtonLinkVariant;
  size?: "md" | "sm";
  icon?: LucideIcon;
  /** Overrides the icon's hover motion (defaults to nudging right). */
  iconHoverClassName?: string;
  /** Opens in a new tab with safe rel attributes and a screen-reader hint. */
  external?: boolean;
};

const variantClasses: Record<ButtonLinkVariant, string> = {
  solid: "bg-accent text-paper hover:bg-ink hover:text-paper",
  outline:
    "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink hover:bg-accent-bright hover:text-night",
  "light-outline":
    "border border-night-line text-night-ink hover:border-night-ink hover:bg-night-ink hover:text-night",
};

const sizeClasses = {
  md: "h-12 gap-2.5 px-5 text-[0.9375rem]",
  sm: "h-10 gap-2 px-4 text-[0.8125rem]",
} as const;

/** Sharp-edged button built on an anchor, used for every CTA on the page. */
export function ButtonLink({
  href,
  children,
  variant = "solid",
  size = "md",
  icon: Icon,
  iconHoverClassName = "group-hover:translate-x-0.5",
  external = false,
  className,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[1px] font-medium leading-none tracking-[-0.01em] transition-colors duration-200",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {children}
      {Icon ? (
        <Icon
          aria-hidden="true"
          className={cn(
            "shrink-0 transition-transform duration-200 ease-out",
            size === "sm" ? "size-3.5" : "size-4",
            iconHoverClassName,
          )}
        />
      ) : null}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
