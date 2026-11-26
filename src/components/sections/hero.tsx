"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % words.length), 2300);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-flex min-w-0 max-w-full overflow-hidden align-middle">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-110%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="break-words font-bold text-clay-deep"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden border-b border-sand bg-cream text-ink">
      <div className="mx-auto grid min-h-[min(720px,85svh)] max-w-[1400px] items-center gap-10 container-px py-12 sm:py-20 lg:grid-cols-[1.4fr_0.85fr] lg:gap-14 lg:py-24">
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-sand-deep bg-cream-paper px-4 py-2"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-clay-deep" />
            <span className="eyebrow !tracking-[0.12em]">{t.hero.eyebrow}</span>
          </motion.div>

          <h1 className="display mt-8 break-words text-[clamp(2.65rem,6vw,6.75rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-ink">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {t.hero.titlePart1}<span className="text-clay-deep">{t.hero.titlePart2}</span>
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-1 text-lg font-medium leading-relaxed text-ink/80 sm:text-2xl"
          >
            {t.hero.weCreate} <RotatingWord words={t.hero.rotatingWords} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 max-w-xl border-l-4 border-clay pl-5"
          >
            <p className="whitespace-pre-line text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
              {t.hero.deliveryText}
            </p>
          </motion.div>
        </div>

        {/* Composición de marca decorativa, sin recursos externos. */}
        <div aria-hidden="true" className="relative isolate mx-auto flex aspect-[5/4] w-full max-w-[520px] flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-5 text-cream-paper sm:p-8 lg:aspect-[4/5]">
          <div className="absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,#C8F45D_1px,transparent_0)] [background-size:22px_22px]" />
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-clay" /><span className="h-2 w-2 rounded-full bg-cream-paper/30" /><span className="h-2 w-2 rounded-full bg-cream-paper/30" /></div>
            <ArrowRight className="h-7 w-7 -rotate-45 text-clay" />
          </div>
          <svg viewBox="0 0 320 240" fill="none" className="mx-auto min-h-0 w-full max-w-[350px] flex-1 py-3" aria-hidden="true">
            <circle cx="160" cy="120" r="105" stroke="currentColor" strokeOpacity="0.13" />
            <circle cx="160" cy="120" r="82" stroke="currentColor" strokeOpacity="0.22" strokeDasharray="3 7" />
            <path d="M94 167V73L160 134L226 73V167" stroke="#C8F45D" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="265" cy="120" r="7" fill="#C8F45D" />
            <circle cx="55" cy="120" r="4" fill="#F7F7F0" />
          </svg>
          <div className="flex items-center justify-between gap-3 rounded-full bg-clay px-4 py-2.5 text-ink sm:px-5">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] sm:text-sm">Mexa Marketing</span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-ink" />
          </div>
        </div>
      </div>
    </section>
  );
}
