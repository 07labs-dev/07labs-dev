import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Wordmark } from "@/components/ui/Wordmark";
import { navigation } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="shell flex h-16 items-center justify-between gap-6 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/#top"
          aria-label="07Labs — home"
          className="inline-flex min-h-11 shrink-0 items-center py-1.5 text-[1.55rem] leading-none text-ink lg:min-h-0 lg:justify-self-start lg:text-[1.75rem]"
        >
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block lg:justify-self-center">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="nav-link inline-block text-[0.875rem] font-medium tracking-[-0.005em] text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:flex lg:justify-self-end">
          <ButtonLink href="/#contact" size="sm" icon={ArrowUpRight}>
            Get in touch
          </ButtonLink>
        </div>

        <MobileMenu links={navigation} />
      </div>
    </header>
  );
}
