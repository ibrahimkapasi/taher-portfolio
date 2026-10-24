import { ArrowUp, BriefcaseBusiness, Camera, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/layout/container";
import { contactActions } from "@/data/contact";

const icons = { LinkedIn: BriefcaseBusiness, Instagram: Camera, Call: Phone, WhatsApp: MessageCircle } as const;

export function Footer() {
  return <footer className="border-t border-border bg-background py-7 sm:py-9">
    <Container><div className="grid gap-7 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-4"><a href="#top" className="inline-block font-display text-3xl font-[850] tracking-[-.065em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" aria-label="Taher, back to top">Taher<span className="text-accent">.</span></a><p className="mt-2 text-sm text-muted">Digital Marketing &amp; Performance Specialist</p></div>

      <nav className="flex flex-wrap gap-2 lg:col-span-5" aria-label="Contact links">{contactActions.map(action=>{const Icon=icons[action.label]; return <a key={action.label} href={action.href} aria-label={action.accessibleLabel} target={action.external?"_blank":undefined} rel={action.external?"noopener noreferrer":undefined} className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-3.5 py-2 text-sm font-bold transition-colors hover:border-accent hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><Icon className="size-4" aria-hidden="true"/>{action.label}</a>})}</nav>

      <div className="flex items-end justify-between gap-5 lg:col-span-3 lg:justify-end"><p className="text-xs font-semibold uppercase tracking-[.08em] text-muted">© {new Date().getFullYear()} Taher</p><a href="#top" className="group flex min-h-11 shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[.1em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent" aria-label="Back to top">Back to top<span className="grid size-9 place-items-center rounded-full border border-border transition-colors group-hover:border-accent group-hover:bg-accent"><ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true"/></span></a></div>
    </div></Container>
  </footer>;
}
