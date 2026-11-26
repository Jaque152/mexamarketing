"use client";

import { webPlans } from "@/lib/products";
import { ProductCard } from "./product-card";
import { useLanguage } from "@/lib/language-context";

export function StoreGrid() {
  const { t } = useLanguage();

  return (
    <div>
      <div className="flex items-center justify-between border-b border-sand pb-5">
        <p className="rounded-full bg-cream px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-clay-deep">
          {String(webPlans.length).padStart(2, "0")} {t.store.plansCountLabel}
        </p>
      </div>

      <div className="mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {webPlans.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </div>
  );
}
