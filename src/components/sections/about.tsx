"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { useLanguage } from "@/lib/language-context";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="nosotros" className="relative scroll-mt-24 bg-cream-paper py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 container-px lg:grid-cols-[1fr_1fr] lg:gap-20">
        
        {/* Panel de capacidades */}
        <div className="relative order-2">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-ink bg-ink text-cream-paper">
              <div className="flex items-center justify-between border-b border-cream-paper/[0.15] px-6 py-5 sm:px-9">
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-clay">Mexa Marketing</span>
                <ArrowRight aria-hidden="true" className="h-5 w-5 -rotate-45 text-clay" />
              </div>
              <div className="p-6 text-cream-paper sm:p-9">
                <p className="mb-6 text-lg font-bold text-cream-paper">{t.about.servicesIncludedEyebrow}</p>
                <ul className="grid gap-2.5">
                  {t.about.servicesList.map((s) => (
                    <li key={s} className="flex items-start gap-3 rounded-2xl border border-cream-paper/10 bg-ink-2 p-4">
                      <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-clay" />
                      <span className="text-sm font-medium leading-relaxed text-cream-paper/90 sm:text-base">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Contenido editorial */}
        <div className="order-1 min-w-0">
          <Reveal>
            <span className="eyebrow inline-flex items-center gap-2.5 text-clay-deep">
              <span className="h-2 w-2 rounded-full bg-clay-deep" />
              {t.about.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-6 text-balance text-4xl font-extrabold leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
              {t.about.titlePart1}{" "}
              <span className="text-clay-deep">{t.about.titlePart2}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-7 max-w-xl space-y-5 text-pretty text-[1.05rem] leading-relaxed text-ink/70">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <Button asChild className="mt-9 h-12 rounded-full bg-clay px-6 font-bold text-ink hover:bg-ink hover:text-cream-paper">
              <Link href="/servicios">
                {t.about.ctaBtn}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
