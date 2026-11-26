"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "./contact-form";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

export function ContactoClient() {
  const { t } = useLanguage();

  const DETAILS = [
    { icon: Phone, label: t.contactPage.detailsLabelPhone, value: "+52 55 9826 1186", href: "tel:+525598261186" },
    { icon: Mail, label: t.contactPage.detailsLabelEmail, value: "support@mexamarketing.com.mx", href: "mailto:support@mexamarketing.com.mx" },
    {
      icon: MapPin,
      label: t.contactPage.detailsLabelAddress,
      value: "Boulevard Adolfo López Mateos 2165, Interior 607A Oficina 607A-B Piso 6, Colonia Los Alpes, Alcaldía Álvaro Obregón, C.P. 01010, Ciudad de México",
      href: "#",
    },
  ];

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-cream">
      <div aria-hidden className="pointer-events-none absolute -bottom-44 -left-44 -z-10 h-[520px] w-[520px] rounded-full border border-sand-deep"></div>
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full border border-sand-deep" />
        <div className="pointer-events-none absolute -right-36 -top-36 h-[420px] w-[420px] rounded-full bg-clay/[0.15]" />
      </div>

      <div className="mx-auto grid max-w-[1320px] gap-6 container-px py-10 sm:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-10">
        <div className="min-w-0 rounded-[2rem] bg-ink p-6 text-cream-paper sm:p-10">
          <span className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-clay/25 bg-clay/10 px-3 py-2 !text-clay">
            <span className="h-2 w-2 rounded-full bg-clay" />
            {t.contactPage.eyebrow}
          </span>
          <h1 className="display mt-7 break-words text-[clamp(2.5rem,4.5vw,4.8rem)] font-extrabold leading-[1.04] text-cream-paper">
            {t.contactPage.titlePart1}
            <span className="text-clay">{t.contactPage.titlePart2}</span>
          </h1>
          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-cream-paper/80">
            {t.contactPage.desc}
          </p>

          <Button asChild className="mt-7 min-h-12 max-w-full whitespace-normal rounded-full border border-clay/40 bg-ink-2 px-5 py-3 text-center font-bold text-clay hover:bg-clay hover:text-ink focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-ink">
            <Link href="/personalizado">{t.contactPage.payBtn}</Link>
          </Button>

          <div className="mt-9 space-y-2 border-t border-cream-paper/[0.15] pt-5">
            {DETAILS.map((d) => (
              <a
                key={d.label}
                href={d.href}
                className="group flex min-w-0 items-start gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-cream-paper/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-clay"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-clay/20 bg-clay/10 text-clay transition-colors group-hover:bg-clay group-hover:text-ink">
                  <d.icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.7rem] font-semibold uppercase tracking-wider text-cream-paper/70">
                    {d.label}
                  </span>
                  <span className="mt-1 block break-words text-sm font-medium leading-relaxed text-cream-paper transition-colors group-hover:text-clay">
                    {d.value}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
