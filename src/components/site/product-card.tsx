"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCart, IVA_RATE } from "@/lib/cart-context";
import { formatMXN, type ProductPlan } from "@/lib/products";
import { useLanguage } from "@/lib/language-context";

export function ProductCard({
  product,
  index,
}: {
  product: ProductPlan;
  index: number;
}) {
  const { add, open } = useCart();
  const { t, lang } = useLanguage();
  const [dialogOpen, setDialogOpen] = useState(false);

  const data = product[lang];

  const handleAdd = () => {
    add(product);
    toast.success(t.store.addedToastTitle, {
      description: data.name,
      action: { label: t.store.viewCartBtn, onClick: () => open() },
    });
  };

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-sand bg-cream-paper p-3 transition-all duration-300 hover:border-clay-deep hover:shadow-lg sm:p-4">
      <span className="pointer-events-none absolute right-6 top-6 z-10 grid h-9 w-9 place-items-center rounded-full bg-cream-paper text-xs font-extrabold tabular-nums text-ink shadow-sm">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-sand">
        <img
          src={product.imageUrl}
          alt={data.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-wide text-cream-paper">
          MXN {lang === "es" ? "+ IVA" : "+ TAX"}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5 sm:px-3">
        <h3 className="display text-2xl font-extrabold leading-tight text-ink">
          {data.name}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/70">
          {data.description}
        </p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
          <div>
            <p className="display text-3xl font-extrabold tabular-nums text-ink">
              {formatMXN(product.priceMXN)}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink/60">
              MXN · {lang === "es" ? "+ IVA" : "+ TAX"}
            </p>
          </div>
          
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="flex min-h-10 items-center gap-1 rounded-full px-2 text-sm font-bold text-clay-deep transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-clay-deep"
              >
                {t.store.cardDetails}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </DialogTrigger>
            
            <DialogContent className="max-h-[92dvh] w-[calc(100%_-_1.5rem)] max-w-3xl overflow-y-auto overflow-x-hidden rounded-[1.75rem] border border-sand bg-cream-paper p-0 text-ink shadow-2xl sm:w-full [&>button]:right-3 [&>button]:top-3 [&>button]:z-50 [&>button]:rounded-full [&>button]:bg-cream-paper [&>button]:p-2 [&>button]:text-ink [&>button]:opacity-100 [&>button]:shadow-sm">
              <div className="grid gap-0 md:grid-cols-2">
                <div className="min-w-0 border-b border-sand bg-cream p-6 md:border-b-0 md:border-r sm:p-8">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-sand">
                    <img
                      src={product.imageUrl}
                      alt={data.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <DialogTitle className="display mt-5 text-3xl font-extrabold leading-tight text-ink">
                    {data.name}
                  </DialogTitle>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {data.description}
                  </p>
                </div>
                <div className="flex min-w-0 flex-col p-6 sm:p-8">
                  <p className="eyebrow text-clay-deep">{t.store.cardIncludes}</p>
                  <ul className="mt-4 flex-1 space-y-3">
                    {data.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm leading-relaxed text-ink/[0.85]">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-clay text-ink">
                          <Check className="h-3 w-3" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-sand pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-ink/[0.65]">
                        {t.store.cardTotalIva}
                      </span>
                      <span className="display text-2xl font-extrabold tabular-nums text-ink">
                        {formatMXN(product.priceMXN)} <span className="text-sm text-clay-deep">MXN</span>
                      </span>
                    </div>
                    <Button
                      className="mt-4 w-full rounded-full bg-clay font-bold text-ink hover:bg-ink hover:text-cream-paper"
                      size="lg"
                      onClick={() => {
                        handleAdd();
                        setDialogOpen(false);
                      }}
                    >
                      {t.store.cardHire}
                      <Plus className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Button onClick={handleAdd} className="mt-5 h-12 w-full rounded-full bg-clay font-bold text-ink transition-colors hover:bg-ink hover:text-cream-paper">
          {t.store.cardHire}
          <Plus className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </article>
  );
}
