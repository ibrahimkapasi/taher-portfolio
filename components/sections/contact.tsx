import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";

import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Instagram, Linkedin } from "@/components/ui/icons";
import { contactActions, primaryContactAction } from "@/data/contact";

const secondaryActions = contactActions.filter((action) => action.label !== "WhatsApp");
const icons = { LinkedIn: Linkedin, Instagram, Call: Phone } as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="on-dark grain relative isolate overflow-hidden border-t border-white/10 bg-ink text-paper">
      <div
        className="slow-spin pointer-events-none absolute -right-[60%] top-1/2 -z-10 hidden aspect-square md:block w-[min(70rem,150vw)] -translate-y-1/2 rounded-full opacity-35 [background:var(--ring)] [mask:radial-gradient(farthest-side,transparent_calc(100%-3px),black_calc(100%-2px))] lg:-right-[30%]"
        style={{ animationDuration: "60s" }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -right-[10%] top-1/3 -z-10 size-[min(40rem,100vw)] rounded-full bg-accent/[0.16] blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-[10%] bottom-0 -z-10 size-[min(36rem,100vw)] rounded-full bg-accent-soft/[0.08] blur-[130px]" aria-hidden="true" />

      <div className="site-container section-y">
        <MotionReveal>
          <div className="flex items-center gap-3">
            <span className="story-ring size-14 shrink-0 p-[3px]">
              <span className="relative block size-full overflow-hidden rounded-full border-2 border-ink">
                <Image src="/images/taher-avatar.jpg" alt="" fill sizes="56px" className="object-cover" />
              </span>
            </span>
            <div className="leading-tight">
              <p className="font-semibold">Taher</p>
              <p className="text-[0.9375rem] text-haze">Open to new campaigns and roles</p>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.06}>
          <h2 id="contact-heading" className="t-h2 mt-10 max-w-[14ch] !text-[clamp(3.25rem,9vw,8.5rem)]">
            Got a launch coming?
          </h2>
        </MotionReveal>
        <MotionReveal delay={0.12}>
          <p className="t-dek mt-7 max-w-[36rem] text-haze">
            Influencer campaigns, Meta and Instagram ads, social media or the whole growth plan. Send a message and
            let&apos;s talk it through.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.18} className="mt-10">
          <a
            href={primaryContactAction.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={primaryContactAction.accessibleLabel}
            className="press group inline-flex min-h-16 w-full items-center justify-between gap-4 rounded-full bg-accent py-2 pl-7 pr-2 font-display text-[1.25rem] font-extrabold tracking-[-0.02em] text-ink shadow-[0_1.25rem_3rem_rgb(255_90_31/0.3)] transition-colors duration-200 hover:bg-paper sm:w-auto sm:min-w-[24rem] sm:text-[1.5rem]"
          >
            <span className="flex items-center gap-3">
              <MessageCircle className="size-6" aria-hidden="true" />
              Message on WhatsApp
            </span>
            <span className="grid size-12 place-items-center rounded-full bg-ink text-paper transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-45">
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </span>
          </a>
        </MotionReveal>

        <MotionStagger as="ul" className="mt-16 grid border-t border-white/12 lg:grid-cols-3">
          {secondaryActions.map((action, index) => {
            const Icon = icons[action.label as keyof typeof icons];
            return (
              <MotionStaggerItem
                key={action.label}
                as="li"
                className={index ? "border-t border-white/12 lg:border-l lg:border-t-0" : ""}
              >
                <a
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noopener noreferrer" : undefined}
                  aria-label={action.accessibleLabel}
                  className="group flex min-h-24 items-center gap-4 py-6 transition-colors duration-200 hover:text-accent lg:px-7"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.6rem] font-bold leading-tight tracking-[-0.02em]">{action.label}</span>
                    <span className="block truncate text-[0.9375rem] text-haze">{action.detail}</span>
                  </span>
                  <ArrowUpRight
                    className="ml-auto size-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </MotionStaggerItem>
            );
          })}
        </MotionStagger>
      </div>
    </section>
  );
}
