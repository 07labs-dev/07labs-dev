import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { buildMailto, siteConfig } from "@/lib/site";

const channels = [
  {
    title: "Business inquiries",
    description:
      "Commercial questions, product partnerships, and licensing.",
    subject: "Business inquiry",
  },
  {
    title: "Collaboration inquiries",
    description:
      "Joint projects, integrations, and ideas worth exploring together.",
    subject: "Collaboration inquiry",
  },
] as const;

export function Contact() {
  const email = siteConfig.contactEmail;
  const generalMailto = buildMailto();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-line bg-paper-deep py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <SectionMarker index="04" label="Contact" aside="Inquiries" />

        <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-12 sm:gap-x-6 lg:mt-16 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-7">
            <h2
              id="contact-heading"
              className="reveal font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink"
            >
              Let&rsquo;s build something{" "}
              <span className="pr-[0.03em] font-serif font-normal italic tracking-[-0.02em]">
                worth using.
              </span>
            </h2>

            <p className="reveal mt-6 max-w-[32rem] text-[1.0625rem] leading-[1.65] text-ink-muted sm:text-[1.125rem]">
              Have a problem worth solving, a product idea to explore, or a
              reason to work together? We&rsquo;d like to hear about it.
            </p>

            {email && generalMailto ? (
              <div className="reveal mt-9 max-w-[38rem] border border-ink/15 bg-paper p-5 sm:p-6">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase leading-none tracking-[0.18em] text-ink-muted">
                      General inquiries
                    </p>
                    <p className="mt-3 font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                      Get in touch.
                    </p>
                    <a
                      href={generalMailto}
                      className="text-link mt-2 inline-block text-sm text-ink-muted transition-colors hover:text-accent"
                    >
                      {email}
                    </a>
                  </div>
                  <ButtonLink
                    href={generalMailto}
                    icon={ArrowRight}
                    className="sm:shrink-0"
                  >
                    Email 07Labs
                  </ButtonLink>
                </div>
              </div>
            ) : (
              <div className="reveal mt-9 max-w-[38rem] border border-ink/15 bg-paper p-5 sm:p-6">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="max-w-[25rem]">
                    <p className="font-mono text-[10px] uppercase leading-none tracking-[0.18em] text-ink-muted">
                      General inquiries
                    </p>
                    <p className="mt-3 font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                      Direct contact is opening soon.
                    </p>
                    <p className="mt-2 text-sm leading-[1.6] text-ink-muted">
                      We&rsquo;re preparing an official inbox for business and
                      collaboration inquiries. Until then, our GitHub
                      organization is the best place to find us.
                    </p>
                  </div>
                  <ButtonLink
                    href={siteConfig.githubUrl}
                    external
                    icon={ArrowUpRight}
                    className="sm:shrink-0"
                  >
                    Visit GitHub
                  </ButtonLink>
                </div>
              </div>
            )}
          </div>

          <div className="reveal col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="mb-4 font-mono text-[10px] uppercase leading-none tracking-[0.18em] text-ink-muted">
              Inquiry desk
            </p>
            <ul className="border-t border-ink/15">
              {channels.map((channel) => {
                const mailto = buildMailto(channel.subject);

                return (
                  <li
                    key={channel.title}
                    className="border-b border-ink/15 py-6"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                        {channel.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[9px] uppercase leading-none tracking-[0.16em] text-ink-muted">
                        {mailto ? "Email" : "Opening soon"}
                      </span>
                    </div>
                    <p className="mt-2 text-[0.9375rem] leading-[1.6] text-ink-muted">
                      {channel.description}
                    </p>
                    {mailto ? (
                      <ArrowLink href={mailto} icon={ArrowRight} className="mt-4">
                        Write to us
                      </ArrowLink>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 max-w-[22rem] font-mono text-[10px] uppercase leading-[1.75] tracking-[0.16em] text-ink-muted">
              {mailtoStatus(email)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function mailtoStatus(email: string | null): string {
  return email
    ? "Email is the fastest way to reach us."
    : "Direct channels will be listed here once they are live.";
}
