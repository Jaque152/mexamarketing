"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag } from "lucide-react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { count, toggle, hydrated } = useCart();
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* nav */}
      <div
        className={cn(
          "transition-all duration-300",
          scrolled
            ? "border-b border-sand bg-cream-paper/95 backdrop-blur-xl shadow-sm"
            : "border-b border-sand/70 bg-cream/95 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-2 px-3 sm:gap-6 sm:px-8 lg:px-12">
          <Link href="/" aria-label="Mexa Marketing inicio" className="shrink-0 rounded-xl">
            <Logo variant="dark" />
          </Link>

          <nav className="hidden items-center gap-2 xl:flex">
            {t.header.nav.map((l: { href: string; label: string }) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "whitespace-nowrap rounded-full px-3 py-2.5 font-sans text-sm font-semibold transition-colors",
                    active ? "bg-clay text-ink" : "text-ink/75 hover:bg-sand hover:text-ink"
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            {/* Selector de Idioma ES | EN */}
            <div className="flex items-center rounded-full border border-sand-deep bg-cream-paper p-0.5 font-sans text-xs font-bold">
              <button
                type="button"
                onClick={() => setLang("es")}
                className={cn(
                  "rounded-full px-2 py-1.5 transition-colors sm:px-2.5",
                  lang === "es"
                    ? "bg-ink text-cream-paper"
                    : "text-ink/70 hover:text-ink"
                )}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={cn(
                  "rounded-full px-2 py-1.5 transition-colors sm:px-2.5",
                  lang === "en"
                    ? "bg-ink text-cream-paper"
                    : "text-ink/70 hover:text-ink"
                )}
              >
                EN
              </button>
            </div>

            <Button asChild size="sm" className="hidden h-11 whitespace-nowrap rounded-full bg-clay px-5 font-bold text-ink transition-colors hover:bg-ink hover:text-cream-paper lg:inline-flex">
              <Link href="/contacto">{t.header.cta}</Link>
            </Button>

            <button
              type="button"
              onClick={toggle}
              aria-label={t.header.cartAria}
              className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-sand-deep bg-cream-paper text-ink transition-colors hover:border-ink hover:bg-sand sm:h-11 sm:w-11"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {hydrated && count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ochre px-1 text-[0.65rem] font-bold text-white ring-2 ring-cream-paper">
                  {count}
                </span>
              )}
            </button>

            {/* mobile menu */}
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label={t.header.menuAria}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-cream-paper transition-colors hover:bg-ink-2 sm:h-11 sm:w-11 xl:hidden"
                >
                  <Menu className="h-[18px] w-[18px]" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full border-l border-sand bg-cream p-0 text-ink sm:max-w-md [&>button]:text-ink"
              >
                <div className="flex h-full flex-col overflow-y-auto bg-cream">
                  <div className="border-b border-sand px-7 py-7">
                    <Logo variant="dark" />
                  </div>
                  <nav className="flex flex-1 flex-col justify-center gap-1 px-7 py-5">
                    {t.header.nav.map((l: { href: string; label: string }, i: number) => (
                      <SheetClose asChild key={l.href}>
                        <Link
                          href={l.href}
                          className="group flex items-center gap-4 border-b border-sand py-5"
                        >
                          <span className="font-mono text-xs font-bold text-clay-deep">
                            0{i + 1}
                          </span>
                          <span className="display text-3xl font-bold text-ink transition-colors group-hover:text-clay-deep">
                            {l.label}
                          </span>
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                  <div className="border-t border-sand bg-cream-paper px-7 py-7">
                    <SheetClose asChild>
                      <Button asChild size="lg" className="h-12 w-full rounded-full bg-clay font-bold text-ink hover:bg-ink hover:text-cream-paper">
                        <Link href="/contacto">{t.header.cta}</Link>
                      </Button>
                    </SheetClose>
                    <p className="mt-5 break-all text-center text-sm font-medium text-ink/70">
                      support@mexamarketing.com.mx
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}