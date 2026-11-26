"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart, IVA_RATE } from "@/lib/cart-context";
import { formatMXN } from "@/lib/products";
import { useLanguage } from "@/lib/language-context";

export function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    iva,
    total,
    isOpen,
    close,
    setQty,
    remove,
    clear,
  } = useCart();
  const { t, lang } = useLanguage();

  return (
    <Sheet open={isOpen} onOpenChange={(o) => !o && close()}>
      <SheetContent
        side="right"
        className="flex h-dvh w-full flex-col gap-0 overflow-hidden border-l border-sand bg-cream-paper p-0 text-ink shadow-2xl sm:max-w-md [&>button]:!text-ink/70 [&>button]:hover:!text-ink"
      >
        <SheetHeader className="shrink-0 space-y-2 border-b border-sand bg-cream px-5 py-6 pr-12 text-left sm:px-6 sm:pr-12">
          <SheetTitle className="flex items-center gap-3 text-ink">
            <span className="eyebrow !text-clay-deep">{t.cart.title}</span>
            <span className="rounded-full bg-clay px-2.5 py-1 text-xs font-bold tabular-nums text-ink">
              [{String(count).padStart(2, "0")}]
            </span>
          </SheetTitle>
          <p className="display text-3xl font-extrabold text-ink">
            {t.cart.selection}
          </p>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-6 overflow-y-auto px-6 py-8 text-center">
            <div className="grid h-24 w-24 place-items-center rounded-[2rem] border border-sand bg-clay/25">
              <ShoppingBag className="h-9 w-9 text-clay-deep" />
            </div>
            <div className="space-y-1.5">
              <p className="display text-2xl text-ink">
                {t.cart.emptyTitle}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.cart.emptyDesc}
              </p>
            </div>
            <Button asChild variant="cream" className="min-h-12 rounded-full bg-clay px-6 font-bold text-ink shadow-none transition-colors hover:bg-ink hover:text-cream-paper focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2" onClick={close}>
              <Link href="/servicios">
                {t.cart.viewServices}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-6">
              {items.map(({ product, qty }) => {
                const data = product[lang];
                
                return (
                  <div key={product.id} className="flex items-start gap-3 rounded-2xl border border-sand bg-cream-paper p-3 sm:gap-4 sm:p-4">
                    <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-sand sm:h-16 sm:w-16">
                      <img src={product.imageUrl} alt={data.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.68rem] font-bold uppercase tracking-wider text-clay-deep">
                        {product.currency}
                      </p>
                      <p className="mt-1 break-words text-base font-bold leading-tight text-ink">
                        {data.name}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex shrink-0 items-center rounded-full border border-sand-deep bg-cream">
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty - 1)}
                            className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-clay-deep"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty + 1)}
                            className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-clay-deep"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold tabular-nums text-ink">
                          {formatMXN(product.priceMXN * qty)} MXN <span className="text-[0.65rem] font-medium text-muted-foreground">+ IVA</span>
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(product.id)}
                      aria-label={t.cart.removeAria}
                      className="grid h-9 w-9 shrink-0 place-items-center self-start rounded-full text-muted-foreground transition-colors hover:bg-ochre/10 hover:text-ochre focus-visible:outline focus-visible:outline-2 focus-visible:outline-clay-deep"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="shrink-0 space-y-4 border-t border-sand bg-cream px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
              <dl className="space-y-2.5 text-sm tabular-nums">
                <div className="flex justify-between gap-3 text-muted-foreground">
                  <dt>{t.cart.subtotal}</dt>
                  <dd>{formatMXN(subtotal)} MXN</dd>
                </div>
                <div className="flex justify-between gap-3 text-muted-foreground">
                  <dt>IVA ({Math.round(IVA_RATE * 100)}%)</dt>
                  <dd>{formatMXN(iva)} MXN</dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-sand-deep pt-4 text-ink">
                  <dt className="display text-base font-semibold normal-case tracking-normal">
                    {t.cart.total}
                  </dt>
                  <dd className="display text-2xl font-extrabold text-clay-deep">
                    {formatMXN(total)} MXN
                  </dd>
                </div>
              </dl>
              <Button asChild variant="cream" size="lg" className="w-full min-h-12 rounded-full bg-clay px-6 font-bold text-ink shadow-none transition-colors hover:bg-ink hover:text-cream-paper focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2" onClick={close}>
                <Link href="/checkout">
                  {t.cart.checkoutBtn}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <button
                type="button"
                onClick={clear}
                className="block w-full rounded-lg py-2 text-center text-sm font-semibold text-muted-foreground transition-colors hover:text-ochre focus-visible:outline focus-visible:outline-2 focus-visible:outline-clay-deep"
              >
                {t.cart.clearBtn}
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
