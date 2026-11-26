"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { useLanguage } from "@/lib/language-context";

export function Process() {
  const { t } = useLanguage();

  return (
    <section id="proceso" className="relative scroll-mt-24 overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] container-px">
        
        <div className="max-w-3xl">
          <span className="eyebrow inline-flex items-center gap-2.5 text-clay-deep">
            <span className="h-2 w-2 rounded-full bg-clay-deep" />
            {t.process.eyebrow}
          </span>
          <Reveal>
            <h2 className="display mt-6 text-balance text-4xl font-extrabold leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
              {t.process.titlePart1}{" "}
              <span className="text-clay-deep">{t.process.titlePart2}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink/70">
              {t.process.desc}
            </p>
          </Reveal>
        </div>

        {/* Etapas numeradas con una cuadrícula adaptable. */}
        <div className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:gap-5">
          {t.process.steps.map((s, i) => (
            <div key={s.n} className="group flex min-w-0 flex-col rounded-[1.75rem] border border-sand-deep bg-cream-paper p-6 transition-colors hover:border-clay-deep sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="display text-5xl font-extrabold leading-none tabular-nums text-clay-deep sm:text-6xl">{s.n}</span>
                <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream text-clay-deep">
                  <ArrowRight className="h-5 w-5 -rotate-45" />
                </span>
              </div>
              <div className="mt-8 border-t border-sand pt-5">
                <p className="display text-2xl font-bold text-ink sm:text-3xl">{s.title}</p>
                <p className="mt-3 text-base leading-relaxed text-ink/70">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-start">
          <Button asChild className="h-12 rounded-full bg-clay px-6 font-bold text-ink hover:bg-ink hover:text-cream-paper">
            <Link href="/servicios">
              {t.process.ctaBtn}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>

      </div>
    </section>
  );
}
