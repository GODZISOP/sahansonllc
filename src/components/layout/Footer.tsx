import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Wholesale Catalog", href: "/#wholesale-products" },
  { label: "US Network", href: "/#workflow-reels" },
  { label: "Contact Us", href: "/contact" },
] as const;

const CATALOG_LINKS = [
  { label: "Home & Kitchen", href: "/products/home-kitchen" },
  { label: "Beauty & Care", href: "/products/beauty-skincare" },
  { label: "Consumer Audio", href: "/products/consumer-audio" },
  { label: "Prime Bulk Case", href: "/products/prime-bulk-case" },
] as const;

const OPERATIONS_LINKS = [
  { label: "48-Hr FBA Prep", href: "/#services" },
  { label: "Brand Direct LOAs", href: "/#faqs" },
  { label: "Wholesale FAQs", href: "/#faqs" },
  { label: "Partner Onboarding", href: "/contact" },
] as const;

const CONNECT_LINKS = [
  { label: "Bilal Qureshi", href: "/contact" },
  { label: "info@shahandsonllc.com", href: "mailto:info@shahandsonllc.com" },
  { label: "+966 59 540 5624", href: "tel:+966595405624" },
  { label: "CA · TX · NJ · FL", href: "/#workflow-reels" },
] as const;

export function Footer() {
  return (
    <footer className="relative z-50 w-full overflow-hidden border-t border-white/[0.08] bg-[#080A0E] pt-14 pb-2 sm:pt-16">
      <div className="relative mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-12">
        {/* Top Row: Left Brand + Right 4 Columns */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[22px] font-bold uppercase tracking-[-0.03em] text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 7.5L12 3.5L19.5 7.5V16.5L12 20.5L4.5 16.5V7.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 12L19.5 7.5M12 12V20.5M12 12L4.5 7.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M8.5 10.2L15.5 6.4"
                    stroke="#FF7A00"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span>SHAH &amp; SON</span>
              <span className="h-2 w-2 rounded-full bg-accent" />
            </Link>
            <p className="mt-3 max-w-[280px] text-[13px] leading-relaxed text-white/55">
              Shah &amp; Son LLC is a US Amazon wholesale distributor specializing
              in brand-direct sourcing and 48-hour FBA fulfillment.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8 lg:grid-cols-[1fr_1fr_1fr_1.4fr]">
            <div>
              <p className="text-[13px] font-semibold text-white">Quick link</p>
              <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/55">
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-white">Catalog</p>
              <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/55">
                {CATALOG_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-white">Operations</p>
              <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/55">
                {OPERATIONS_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-white">Connect</p>
              <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/55">
                {CONNECT_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="whitespace-nowrap transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Copyright & Standards Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-2 text-[12px] text-white/45 sm:mt-16 sm:flex-row sm:items-center">
          <p>© 2026 Shah &amp; Son LLC. All rights reserved.</p>
          <p className="font-mono text-[11.5px] text-white/45">
            Authorized Brand Distribution · US 50-State FBA Prep
          </p>
        </div>

        {/* Massive Luminous Gradient Wordmark (Signal Amber -> Obsidian Fade) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-4 select-none overflow-hidden text-center"
        >
          <p
            className="bg-gradient-to-b from-[#FF8C24] via-[#CC5800]/65 to-transparent bg-clip-text text-[clamp(3.3rem,13.5vw,10.6rem)] font-bold uppercase leading-[0.82] tracking-[-0.04em] text-transparent"
            style={{
              maskImage:
                "radial-gradient(ellipse 85% 92% at 50% 42%, black 42%, transparent 98%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 85% 92% at 50% 42%, black 42%, transparent 98%)",
            }}
          >
            SHAH &amp; SON
          </p>
        </div>
      </div>
    </footer>
  );
}
