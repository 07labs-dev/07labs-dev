import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { products, type Product } from "@/lib/products";
import { siteConfig } from "@/lib/site";

/** Dark index panel rendered once at least one product is published. */
function ProductIndex({ items }: { items: readonly Product[] }) {
  return (
    <ol className="flex w-full flex-col border border-night-line bg-night-soft">
      {items.map((product, index) => {
        const isExternal = product.href?.startsWith("http") ?? false;

        return (
          <li
            key={product.slug}
            id={`product-${product.slug}`}
            className="border-b border-night-line p-6 last:border-b-0 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-night-muted">
              <span>
                <span className="text-accent-bright">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                / {product.category}
              </span>
              <span className="flex items-center gap-2 text-night-ink">
                <span
                  aria-hidden="true"
                  className="status-dot text-accent-bright"
                />
                {product.status}
              </span>
            </div>
            <h3 className="mt-5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.035em] text-night-ink">
              {product.name}
            </h3>
            <p className="mt-3 max-w-[32rem] text-[0.95rem] leading-[1.65] text-night-muted">
              {product.summary}
            </p>
            {product.href ? (
              <ArrowLink
                href={product.href}
                tone="light"
                external={isExternal}
                className="mt-5"
              >
                Explore {product.name}
              </ArrowLink>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

/** Honest, designed empty state shown until the first product is finalized. */
function ProductsEmptyState() {
  return (
    <div className="@container relative flex w-full flex-col overflow-hidden border border-night-line bg-night-soft">
      {/* Docket header */}
      <div className="flex items-center justify-between gap-4 border-b border-night-line px-5 py-3.5 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-night-muted sm:px-7">
        <span>Docket / 001</span>
        <span className="flex items-center gap-2 text-night-ink">
          <span
            aria-hidden="true"
            className="status-dot text-accent-bright"
          />
          In development
        </span>
      </div>

      {/* Docket body */}
      <div className="relative flex-1 overflow-hidden px-5 pb-10 pt-9 sm:px-7 sm:pb-12 sm:pt-11">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[4.5cqw] top-[2.5cqw] hidden select-none font-display text-[30cqw] font-semibold leading-none tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_var(--color-night-line)] md:block lg:hidden xl:block"
        >
          01
        </span>

        <div className="relative max-w-[25rem]">
          <p className="font-mono text-[10px] uppercase leading-none tracking-[0.18em] text-accent-bright">
            Product index · Opening soon
          </p>
          <p className="mt-5 max-w-[19rem] font-display text-[clamp(1.8rem,2.8vw,2.55rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-night-ink sm:max-w-[22rem]">
            The first entry is on its way.
          </p>
          <p className="mt-4 max-w-[24rem] text-[0.9375rem] leading-[1.65] text-night-muted">
            Product names and public details aren&rsquo;t final yet. This index
            will open as soon as the first release is ready.
          </p>
        </div>
      </div>

      {/* Docket metadata */}
      <dl className="grid grid-cols-1 border-t border-night-line sm:grid-cols-3">
        <div className="border-b border-night-line px-5 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-7 lg:px-5 xl:px-7">
          <dt className="font-mono text-[9px] uppercase leading-none tracking-[0.18em] text-night-muted">
            Focus
          </dt>
          <dd className="mt-2.5 text-[0.8125rem] leading-none text-night-ink">
            SaaS · Dev tools · AI
          </dd>
        </div>
        <div className="border-b border-night-line px-5 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-7 lg:px-5 xl:px-7">
          <dt className="font-mono text-[9px] uppercase leading-none tracking-[0.18em] text-night-muted">
            Next
          </dt>
          <dd className="mt-2.5 text-[0.8125rem] leading-none text-night-ink">
            First public release
          </dd>
        </div>
        <div className="px-5 py-4 sm:px-7 lg:px-5 xl:px-7">
          <dt className="font-mono text-[9px] uppercase leading-none tracking-[0.18em] text-night-muted">
            Details
          </dt>
          <dd className="mt-2.5 text-[0.8125rem] leading-none text-night-ink">
            To be announced
          </dd>
        </div>
      </dl>
    </div>
  );
}

export function Products() {
  const hasProducts = products.length > 0;

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="on-dark border-b border-night-line bg-night py-20 text-night-ink sm:py-24 lg:py-32"
    >
      <div className="shell">
        <SectionMarker
          invert
          index="02"
          label="Products"
          aside={hasProducts ? `${products.length} listed` : "Index opening soon"}
        />

        <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-12 sm:gap-x-6 lg:mt-16 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-5">
            <h2
              id="products-heading"
              className="reveal font-display text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-night-ink"
            >
              {hasProducts ? (
                <>
                  Products from{" "}
                  <span className="pr-[0.03em] font-serif font-normal italic tracking-[-0.02em]">
                    07Labs.
                  </span>
                </>
              ) : (
                <>
                  First products,{" "}
                  <span className="pr-[0.03em] font-serif font-normal italic tracking-[-0.02em] text-accent-bright">
                    in development.
                  </span>
                </>
              )}
            </h2>

            <p className="reveal mt-6 max-w-[29rem] text-[1.0625rem] leading-[1.65] text-night-muted">
              {hasProducts
                ? "A growing index of software built by 07Labs. Each product is listed with what it does, how it works, and who it is for."
                : "We're building our first products now. Each one will be introduced here with a clear explanation of the problem it solves, how it works, and who it's for."}
            </p>

            <div className="reveal mt-8">
              <ArrowLink
                href={siteConfig.githubUrl}
                tone="light"
                external
              >
                Follow development on GitHub
              </ArrowLink>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            <div className="reveal flex">
              {hasProducts ? (
                <ProductIndex items={products} />
              ) : (
                <ProductsEmptyState />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
