"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { useLanguage } from "@/lib/language-context";

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="servicios" className="scroll-mt-24 border-t border-ink-2 bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] container-px">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow inline-flex items-center gap-2.5 !text-clay">
              <span className="h-2 w-2 rounded-full bg-clay" />
              {t.services.eyebrow}
            </span>
            <Reveal>
              <h2 className="display mt-6 text-balance text-4xl font-extrabold leading-[1.02] text-cream-paper sm:text-5xl lg:text-6xl">
                {t.services.title}
              </h2>
            </Reveal>
          </div>
          <p className="max-w-sm border-l-2 border-clay pl-5 text-pretty text-base leading-relaxed text-cream-paper/75">
            {t.services.desc}
          </p>
        </div>

        <div className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item, i) => (
            <Reveal key={item.n} delay={i * 0.1} className="h-full">
              <Link
                href="/servicios"
                className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-cream-paper/[0.15] bg-ink-2 p-6 transition-colors duration-300 hover:border-clay hover:bg-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay sm:p-8"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-cream-paper/10 transition-colors group-hover:border-ink/[0.15]" />
                
                <div>
                  <span className="inline-flex rounded-full border border-cream-paper/20 px-3 py-1 text-xs font-bold tabular-nums text-clay group-hover:border-ink/20 group-hover:text-ink">
                    {item.n}
                  </span>
                  <h3 className="display mt-6 text-2xl font-extrabold leading-tight text-cream-paper transition-colors group-hover:text-ink sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-cream-paper/75 transition-colors group-hover:text-ink/80">
                    {item.desc}
                  </p>
                </div>
                
                <div className="mt-8 flex justify-end">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-cream-paper/20 bg-ink text-clay transition-all group-hover:border-ink group-hover:text-clay">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
