"use client";

import { StoreGrid } from "@/components/site/store-grid";
import { useLanguage } from "@/lib/language-context";

export function ServiciosClient() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-sand bg-cream">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -right-24 -top-32 h-[440px] w-[440px] rounded-full border border-sand-deep" />
          <div className="absolute -right-10 -top-16 h-[300px] w-[300px] rounded-full border border-sand-deep" />
          <div className="absolute right-[8%] top-[22%] h-5 w-5 rounded-full bg-clay" />
        </div>
        <div className="mx-auto flex max-w-[1400px] flex-col items-start container-px py-14 sm:py-24">
          <span className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-sand-deep bg-cream-paper px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-clay-deep" />
            {t.servicesPage.eyebrow}
          </span>
          <h1 className="display mt-7 max-w-4xl text-balance text-[clamp(2.75rem,7vw,6.5rem)] font-extrabold leading-[0.98] text-ink">
            {t.servicesPage.titlePart1}{" "}
            <span className="text-clay-deep">{t.servicesPage.titlePart2}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
            {t.servicesPage.desc}
          </p>
        </div>
      </section>

      <section className="bg-cream-paper py-12 sm:py-20">
        <div className="mx-auto max-w-[1400px] container-px">
          <StoreGrid />
        </div>
      </section>
    </>
  );
}
