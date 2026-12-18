"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Home, Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/animation";
import { scrollToSection } from "@/lib/scroll";

const NAV_ITEMS = [
  { label: "Home", href: "/", sectionId: "hero" },
  { label: "Products", href: "/#wholesale-products", sectionId: "wholesale-products" },
  { label: "US Network", href: "/#workflow-reels", sectionId: "workflow-reels" },
  { label: "FAQs", href: "/#faqs", sectionId: "faqs" },
  { label: "Contact", href: "/contact", sectionId: null },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE.out }}
      className="relative z-40 w-full px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5"
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4">
        {/* Left: Shah & Son LLC Brand Mark */}
        <Link
          href="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              scrollToSection("hero");
            }
          }}
          className="group flex items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-obsidian text-white shadow-[0_6px_16px_-6px_rgba(14,17,23,0.45)] transition-transform duration-200 group-hover:scale-[1.04]">
            <svg
              width="20"
              height="20"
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
          <div className="flex items-baseline gap-1.5">
            <span className="text-[17px] font-bold tracking-[-0.03em] text-foreground">
              Shah &amp; Son
            </span>
            <span className="hidden sm:inline font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-secondary">
              LLC
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
        </Link>

        {/* Center: Floating Pill Nav (matches reference layout) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 rounded-full border border-slate-900/[0.07] bg-white/88 p-1.5 shadow-[0_10px_28px_-14px_rgba(14,17,23,0.16)] backdrop-blur-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/contact"
                ? pathname === "/contact"
                : item.href === "/" && isHome;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (isHome && item.sectionId) {
                    e.preventDefault();
                    scrollToSection(item.sectionId);
                  }
                }}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  isActive
                    ? "bg-obsidian text-white shadow-[0_4px_12px_-4px_rgba(14,17,23,0.45)]"
                    : "text-ink-secondary hover:bg-slate-900/[0.04] hover:text-foreground"
                )}
              >
                {isActive && (
                  <Home className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Partner Metric Badge + CTA Pill */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-slate-900/[0.06] bg-white/80 py-1 pl-1.5 pr-3 shadow-xs backdrop-blur-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-obsidian text-accent">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[12px] font-semibold text-foreground">
                +180
              </span>
              <span className="text-[11px] font-medium text-ink-secondary">
                Brands
              </span>
            </div>
          </div>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 bg-white/90 px-4 py-2 text-[13px] font-semibold text-foreground transition-all duration-200 hover:border-obsidian hover:bg-obsidian hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Partner Portal</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 bg-white/90 text-foreground shadow-xs md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4.5 w-4.5" />
          ) : (
            <Menu className="h-4.5 w-4.5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.out }}
            aria-label="Mobile Navigation"
            className="mx-auto mt-3 max-w-[1380px] rounded-2xl border border-slate-900/10 bg-white/95 p-4 shadow-xl backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/contact"
                    ? pathname === "/contact"
                    : item.href === "/" && isHome;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      setMobileOpen(false);
                      if (isHome && item.sectionId) {
                        e.preventDefault();
                        scrollToSection(item.sectionId);
                      }
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium",
                      isActive
                        ? "bg-obsidian text-white"
                        : "text-ink-secondary hover:bg-slate-900/[0.04] hover:text-foreground"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white"
              >
                <span>Partner Portal</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
