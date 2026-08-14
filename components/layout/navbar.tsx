"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 py-3"
    >
      <Container>
      <div
        className={cn(
          "relative z-20 flex items-center justify-between rounded-full border px-3 py-2.5 transition-[background-color,border-color,box-shadow] duration-300 sm:px-4",
          isScrolled || isOpen
            ? "border-border/90 bg-background/95 shadow-[0_0.75rem_2.25rem_rgba(23,23,21,0.09)] backdrop-blur-xl"
            : "border-foreground/15 bg-background/85 shadow-[0_0.4rem_1.5rem_rgba(23,23,21,0.05)] backdrop-blur-md",
        )}
      >
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-[-0.06em] sm:text-2xl"
          aria-label="Taher, back to top"
          onClick={closeMenu}
        >
          Taher<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-foreground/5 focus-visible:bg-foreground/5"
            >
              {link.label}
              <span className="absolute inset-x-3 bottom-1 h-0.5 origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 inline-flex min-h-11 items-center justify-center rounded-full border border-accent bg-accent px-5 py-2.5 text-sm font-extrabold leading-none text-foreground shadow-[0_0.45rem_1.25rem_rgba(255,90,31,0.2)] transition-[background-color,border-color,box-shadow,color] hover:border-foreground hover:bg-foreground hover:text-on-dark hover:shadow-[0_0.55rem_1.5rem_rgba(23,23,21,0.16)] focus-visible:border-foreground"
          >
            Let&apos;s Talk
          </a>
        </nav>

        <button
          type="button"
          className="grid size-12 place-items-center rounded-full border border-border bg-surface lg:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      </Container>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-10 overflow-y-auto bg-background px-[var(--gutter)] pb-8 pt-28 lg:hidden"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="mx-auto flex min-h-[calc(100dvh-9rem)] max-w-3xl flex-col" aria-label="Mobile navigation">
              <div className="flex flex-1 flex-col justify-center py-8">
                {links.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="border-b border-border py-4 font-display text-[clamp(2.25rem,12vw,4.5rem)] font-extrabold leading-none tracking-[-0.06em]"
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + index * 0.05, duration: 0.4 }}
                    onClick={closeMenu}
                  >
                    {link.label}<span className="text-accent">.</span>
                  </motion.a>
                ))}
              </div>
              <a
                href="#contact"
                className="flex min-h-14 items-center justify-center rounded-full bg-accent px-6 py-4 font-bold"
                onClick={closeMenu}
              >
                Let&apos;s Talk
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
