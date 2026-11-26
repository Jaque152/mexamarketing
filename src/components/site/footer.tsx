"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { useLanguage } from "@/lib/language-context";

function VisaBadge() {
  return (
    <span className="grid h-8 w-12 place-items-center rounded-md bg-cream-paper shadow-sm">
      <span className="font-display text-sm font-black italic tracking-tight text-[#1434CB]">
        VISA
      </span>
    </span>
  );
}

function MastercardBadge() {
  return (
    <span className="flex h-8 w-12 items-center justify-center rounded-md bg-cream-paper shadow-sm">
      <span className="h-5 w-5 rounded-full bg-[#EB001B]" />
      <span className="-ml-2 h-5 w-5 rounded-full bg-[#F79E1B] mix-blend-multiply opacity-90" />
    </span>
  );
}

export function Footer() {
  const { t } = useLanguage();

  const legalRoutes = ["/privacidad", "/terminos", "/devoluciones"];

  return (
    <footer className="ink-panel border-t border-ink-2 text-cream-paper">
      <div className="mx-auto max-w-[1400px] container-px">
        {/* main */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.2fr_1.1fr_1fr] lg:gap-16 lg:py-20">
          <div className="space-y-7">
            <Logo variant="cream" />
            <div className="flex flex-col gap-3">
              {t.footer.legal.map((label: string, index: number) => (
                <Link
                  key={label}
                  href={legalRoutes[index] || "#"}
                  className="w-fit text-sm font-medium text-cream-paper/70 transition-colors hover:text-clay"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-clay">{t.footer.contactEyebrow}</p>
            <div className="flex flex-col gap-3 text-sm sm:text-base">
              <a
                href="tel:+525598261186"
                className="break-words font-medium text-cream-paper/80 transition-colors hover:text-clay"
              >
                +52 55 9826 1186
              </a>
              <a
                href="mailto:support@mexamarketing.com.mx"
                className="break-words font-medium text-cream-paper/80 transition-colors hover:text-clay"
              >
                support@mexamarketing.com.mx
              </a>
            </div>
          </div>

          <div className="space-y-5">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-clay">{t.footer.addressEyebrow}</p>
            <p className="max-w-xs text-sm leading-relaxed text-cream-paper/70 font-medium">
              {t.footer.addressText}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <VisaBadge />
              <MastercardBadge />
            </div>
          </div>
        </div>

        {/* bottom */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-cream-paper/[0.15] py-7 sm:flex-row sm:items-center">
          <p className="text-xs font-medium text-cream-paper/[0.65]">
            {t.footer.copyright.replace(/Mexa Marketing(?:\.com\.mx)?/gi, 'Mexa Marketing')}
          </p>
          <p className="text-xs font-medium text-cream-paper/[0.65]">
            Mexa Marketing · mexamarketing.com.mx
          </p>
        </div>
      </div>
    </footer>
  );
}