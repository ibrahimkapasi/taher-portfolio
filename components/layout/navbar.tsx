"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { motionEase, motionEaseInOut } from "@/components/motion/variants";
import { contactActions, primaryContactAction } from "@/data/contact";
import { cn } from "@/lib/utils";

const links = [
  { label: "Creators", href: "#creators", sections: ["creators"] },
  { label: "Ads", href: "#ads", sections: ["ads"] },
  { label: "Work", href: "#work", sections: ["work", "gamingcon", "results"] },
  { label: "About", href: "#about", sections: ["about", "skills"] },
  { label: "Experience", href: "#experience", sections: ["experience"] },
];

const spiedSections = links.flatMap((link) => link.sections);

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label="Taher, back to top"
      className="group flex items-center gap-2.5 rounded-full pr-1"
    >
      <span className="story-ring grid size-9 shrink-0 place-items-center">
        <span className="relative block size-full overflow-hidden rounded-full border-2 border-ink bg-ink-3">
          <Image src="/images/taher-avatar.jpg" alt="" fill sizes="36px" className="object-cover" />
        </span>
      </span>
      <span className="font-display text-[1.35rem] font-extrabold tracking-[-0.03em] text-paper [font-variation-settings:'wdth'_85]">
        Taher
      </span>
    </a>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  // Hide while scrolling down, reveal on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      if (Math.abs(y - lastY) < 6) return;
      setIsHidden(y > lastY && y > 480);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for the section in the middle of the viewport.
  useEffect(() => {
    const elements = spiedSections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const match = links.find((link) => link.sections.includes(entry.target.id));
          setActive(match ? match.href : null);
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    const top = document.getElementById("top");
    const topObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(null);
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    if (top) topObserver.observe(top);
    return () => {
      observer.disconnect();
      topObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) {
      firstLinkRef.current?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      menuButtonRef.current?.focus({ preventScroll: true });
    }
    wasOpen.current = isOpen;
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <header
      className={cn(
        "on-dark fixed inset-x-0 top-0 z-50 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] sm:pt-4",
        isHidden && !isOpen && "-translate-y-[130%]",
      )}
    >
      <span className="page-progress bg-blend absolute inset-x-0 top-0 h-[2px]" aria-hidden="true" />
      <div className="site-container">
        <div
          className={cn(
            "relative z-20 flex items-center justify-between gap-4 rounded-full border py-1.5 pl-1.5 pr-1.5 transition-[background-color,border-color,box-shadow] duration-300 sm:pr-2",
            isScrolled || isOpen
              ? "border-white/10 bg-ink/85 shadow-[0_1rem_2.5rem_rgb(0_0_0/0.35)] backdrop-blur-xl"
              : "border-white/10 bg-ink/55 backdrop-blur-md",
          )}
        >
          <Logo onClick={close} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[0.9375rem] font-semibold transition-colors duration-200",
                    isActive ? "text-white" : "text-haze hover:text-white",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.15 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="press hidden min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[0.9375rem] font-semibold text-ink transition-colors duration-200 hover:bg-paper sm:inline-flex"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Let&apos;s talk
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="press flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-[0.9375rem] font-semibold text-paper lg:hidden"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              <span>{isOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-10 flex flex-col overflow-y-auto overscroll-contain bg-ink px-[var(--gutter)] pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-28 lg:hidden"
            initial={reduceMotion ? { opacity: 0 } : { clipPath: "circle(0% at 92% 2.25rem)" }}
            animate={reduceMotion ? { opacity: 1 } : { clipPath: "circle(150% at 92% 2.25rem)" }}
            exit={reduceMotion ? { opacity: 0 } : { clipPath: "circle(0% at 92% 2.25rem)" }}
            transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: motionEaseInOut }}
          >
            <div className="pointer-events-none absolute -right-24 top-24 size-72 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -left-24 bottom-24 size-72 rounded-full bg-accent-soft/10 blur-3xl" aria-hidden="true" />
            <nav className="relative flex flex-1 flex-col justify-center" aria-label="Mobile">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={close}
                  className="flex items-baseline justify-between border-b border-white/10 py-4 font-display text-[clamp(2.5rem,12vw,4.25rem)] font-extrabold leading-none tracking-[-0.035em] text-paper [font-variation-settings:'wdth'_78]"
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + index * 0.05, duration: 0.5, ease: motionEase }}
                >
                  {link.label}
                  <span
                    className={cn(
                      "size-3 rounded-full",
                      link.label === "Creators" ? "bg-accent" : link.label === "Ads" ? "bg-paper" : "bg-white/20",
                    )}
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="relative mt-8 grid gap-3"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5, ease: motionEase }}
            >
              <a
                href={primaryContactAction.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="press flex min-h-14 items-center justify-center gap-2 rounded-full bg-accent px-6 font-semibold text-ink"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Message on WhatsApp
              </a>
              <div className="grid grid-cols-3 gap-2">
                {contactActions
                  .filter((action) => action.label !== "WhatsApp")
                  .map((action) => (
                    <a
                      key={action.label}
                      href={action.href}
                      target={action.external ? "_blank" : undefined}
                      rel={action.external ? "noopener noreferrer" : undefined}
                      aria-label={action.accessibleLabel}
                      className="press flex min-h-12 items-center justify-center rounded-full border border-white/15 text-sm font-semibold text-paper"
                    >
                      {action.label}
                    </a>
                  ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
