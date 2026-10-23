import { ArrowUp } from "lucide-react";

const links = [
  { label: "Creators", href: "#creators" },
  { label: "Ads", href: "#ads" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="on-dark border-t border-white/10 bg-ink py-10 text-paper">
      <div className="site-container grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <a href="#top" className="font-display text-[1.75rem] font-extrabold tracking-[-0.03em] [font-variation-settings:'wdth'_85]" aria-label="Taher, back to top">
            Taher
          </a>
          <p className="mt-1 text-[0.9375rem] text-haze">Influencer marketing and Meta ads for gaming brands.</p>
        </div>
        <nav className="lg:col-span-5" aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[0.9375rem] font-semibold text-haze transition-colors duration-200 hover:text-paper">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
          <p className="text-[0.875rem] text-haze">© {new Date().getFullYear()} Taher</p>
          <a
            href="#top"
            className="press group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[0.875rem] font-semibold transition-colors duration-200 hover:border-white/40"
          >
            Back to top
            <ArrowUp className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
