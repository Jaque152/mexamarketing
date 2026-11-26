"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowRight,
  Check,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Loader2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useCart, IVA_RATE } from "@/lib/cart-context";
import { formatMXN } from "@/lib/products";
import { useLanguage } from "@/lib/language-context";
import { processCheckout, type CheckoutFormState, type CheckoutItem } from "@/app/actions/checkout";

// Forzamos que los campos requeridos coincidan estrictamente con la interfaz del servidor
const REQUIRED: (keyof CheckoutFormState)[] = [
  "nombre",
  "apellidos",
  "email",
  "telefono",
  "direccion",
  "ciudad",
  "estado",
  "cp",
  "card",
  "cardName",
  "exp",
  "cvc",
];

function Field({
  label,
  children,
  error,
  className,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-2 block text-sm font-bold text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-2 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function SectionTitle({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-3 border-b border-sand pb-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-clay text-sm font-extrabold tabular-nums text-ink">
        {n}
      </span>
      <h2 className="display text-2xl font-extrabold text-ink">{title}</h2>
    </div>
  );
}

const inputBase =
  "flex w-full h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0 outline-none focus:border-clay-deep focus:ring-2 focus:ring-clay-deep/20";

export function CheckoutClient() {
  const { items, subtotal, iva, total, hydrated, setQty, remove, clear } = useCart();
  const { t, lang } = useLanguage();
  
  const [form, setForm] = useState<Partial<CheckoutFormState>>({ pais: "México" });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormState, string>>>({});
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<{ no: string; total: number } | null>(null);

  const update = (k: keyof CheckoutFormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const fmtCard = (v: string) =>
    v
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();

  const fmtExp = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const validate = () => {
    const e: Partial<Record<keyof CheckoutFormState, string>> = {};
    for (const k of REQUIRED) if (!form[k]?.trim()) e[k] = t.checkout.requiredErr;
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      e.email = t.checkout.invalidEmail;
    if (form.cp && !/^\d{5}$/.test(form.cp)) e.cp = t.checkout.digits5;
    if (form.card && form.card.replace(/\s/g, "").length < 15)
      e.card = t.checkout.incompleteNum;
    if (form.exp && !/^\d{2}\/\d{2}$/.test(form.exp)) e.exp = "MM/AA";
    if (form.cvc && !/^\d{3,4}$/.test(form.cvc)) e.cvc = "3–4";
    
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (items.length === 0) return;
    
    if (!validate()) {
      toast(t.checkout.toastReview, {
        description: t.checkout.toastReviewDesc,
      });
      const first = document.querySelector("[data-error='true']");
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    
    setLoading(true);

    // Mapeamos estrictamente los items a la interfaz que espera el servidor (eliminando el uso de `any`)
    const checkoutItems: CheckoutItem[] = items.map((i) => ({
      product: {
        id: i.product.id,
        priceMXN: i.product.priceMXN,
        es: { name: i.product.es.name },
        en: { name: i.product.en.name },
      },
      qty: i.qty,
    }));

    const result = await processCheckout({
      form: form as CheckoutFormState,
      items: checkoutItems,
      totals: { subtotal, iva, total },
      lang: lang as "es" | "en",
    });

    setLoading(false);

    if (result.success) {
      if (result.redirectTo) {
        window.location.href = result.redirectTo;
        return;
      }
      
      setOrder({ no: result.orderId!, total });
      clear();
      toast(t.checkout.toastConfirmed, { description: `${t.checkout.toastFolio} ${result.orderId}` });
      
    } else {
      toast.error("Error en el pago", { description: result.error });
    }
  };

  if (order) {
    return (
      <div className="mx-auto max-w-2xl container-px py-16 text-center sm:py-24">
        <span className="mx-auto grid h-24 w-24 place-items-center rounded-[2rem] bg-clay text-ink">
          <Check className="h-9 w-9" />
        </span>
        <h1 className="display mt-8 text-balance text-4xl font-extrabold text-ink sm:text-5xl">
          {t.checkout.successThankYou}
        </h1>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          {t.checkout.successDesc}
        </p>
        <div className="mx-auto mt-9 max-w-md rounded-[1.75rem] border border-sand bg-cream-paper p-6 text-left shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {t.checkout.folioLabel}
            </span>
            <span className="break-all text-sm font-bold tabular-nums text-ink">
              {order.no}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {t.checkout.totalPaid}
            </span>
            <span className="display text-2xl font-extrabold tabular-nums text-clay-deep">
              {formatMXN(order.total)} MXN
            </span>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button asChild className="min-h-12 rounded-full bg-clay px-6 font-bold text-ink shadow-none transition-colors hover:bg-ink hover:text-cream-paper focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2">
            <Link href="/servicios">{t.checkout.exploreMore}</Link>
          </Button>
          <Button asChild variant="outline" className="min-h-12 rounded-full border-sand-deep bg-cream-paper px-6 font-bold text-ink hover:bg-sand">
            <Link href="/">{t.checkout.backHome}</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center container-px py-24 text-center sm:py-32">
        <span className="grid h-24 w-24 place-items-center rounded-[2rem] border border-sand bg-clay/25 text-clay-deep">
          <ShoppingBag className="h-8 w-8" />
        </span>
        <h1 className="display mt-7 text-balance text-4xl font-extrabold text-ink">
          {t.checkout.emptyTitle}
        </h1>
        <p className="mt-3 text-muted-foreground">
          {t.checkout.emptyDesc}
        </p>
        <Button asChild className="mt-8 min-h-12 rounded-full bg-clay px-6 font-bold text-ink shadow-none transition-colors hover:bg-ink hover:text-cream-paper focus-visible:ring-2 focus-visible:ring-clay-deep focus-visible:ring-offset-2">
          <Link href="/servicios">
            {t.checkout.viewServices}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1320px] container-px py-10 sm:py-16">
      <div className="mb-8 rounded-[2rem] border border-sand bg-cream-paper p-6 sm:mb-10 sm:p-10">
        <span className="eyebrow inline-flex items-center gap-2.5 rounded-full bg-clay/25 px-3 py-2 !text-clay-deep">
          <span className="h-2 w-2 rounded-full bg-clay-deep" />
          {t.checkout.eyebrow}
        </span>
        <h1 className="display mt-5 text-balance text-4xl font-extrabold leading-[1.05] text-ink sm:text-6xl">
          {t.checkout.title}
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start lg:gap-8"
      >
        <div className="min-w-0 space-y-6">
          <div className="min-w-0 rounded-[1.75rem] border border-sand bg-cream-paper p-5 shadow-sm sm:p-8">
            <SectionTitle n="01" title={t.checkout.contactSec} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={t.checkout.name} error={errors.nombre}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  data-error={!!errors.nombre}
                  value={form.nombre || ""}
                  onChange={(e) => update("nombre", e.target.value)}
                  placeholder={t.checkout.name}
                />
              </Field>
              <Field label={t.checkout.lastName} error={errors.apellidos}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.apellidos || ""}
                  onChange={(e) => update("apellidos", e.target.value)}
                  placeholder={t.checkout.lastName}
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  type="email"
                  value={form.email || ""}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="tu@correo.com"
                />
              </Field>
              <Field label={t.contact.phone} error={errors.telefono}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.telefono || ""}
                  onChange={(e) => update("telefono", e.target.value)}
                  placeholder="+52 ..."
                />
              </Field>
            </div>
          </div>

          <div className="min-w-0 rounded-[1.75rem] border border-sand bg-cream-paper p-5 shadow-sm sm:p-8">
            <SectionTitle n="02" title={t.checkout.billingSec} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={t.checkout.company}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.empresa || ""}
                  onChange={(e) => update("empresa", e.target.value)}
                  placeholder={t.checkout.companyPlaceholder}
                />
              </Field>
              <Field label={t.checkout.rfc}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.rfc || ""}
                  onChange={(e) => update("rfc", e.target.value.toUpperCase())}
                  placeholder="XAXX010101000"
                />
              </Field>
              <Field
                label={t.checkout.address}
                error={errors.direccion}
                className="sm:col-span-2"
              >
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.direccion || ""}
                  onChange={(e) => update("direccion", e.target.value)}
                  placeholder={t.checkout.addressPlaceholder}
                />
              </Field>
              <Field label={t.checkout.city} error={errors.ciudad}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.ciudad || ""}
                  onChange={(e) => update("ciudad", e.target.value)}
                  placeholder={t.checkout.city}
                />
              </Field>
              <Field label={t.checkout.state} error={errors.estado}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.estado || ""}
                  onChange={(e) => update("estado", e.target.value)}
                  placeholder={t.checkout.state}
                />
              </Field>
              <Field label={t.checkout.zip} error={errors.cp}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.cp || ""}
                  onChange={(e) =>
                    update("cp", e.target.value.replace(/\D/g, "").slice(0, 5))
                  }
                  placeholder="06700"
                  inputMode="numeric"
                />
              </Field>
              <Field label={t.checkout.country}>
                <select
                  value={form.pais || "México"}
                  onChange={(e) => update("pais", e.target.value)}
                  className={inputBase}
                >
                  <option>México</option>
                  <option>Estados Unidos</option>
                  <option>Colombia</option>
                  <option>Argentina</option>
                  <option>España</option>
                </select>
              </Field>
            </div>
          </div>

          <div className="min-w-0 rounded-[1.75rem] border border-sand bg-cream-paper p-5 shadow-sm sm:p-8">
            <SectionTitle n="03" title={t.checkout.paymentSec} />
            
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sand bg-cream px-4 py-3 text-xs font-medium text-ink/80">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 shrink-0 text-clay-deep" />
                Pago encriptado y seguro
              </div>
              <img 
                src="/logo-keycop-2.png" 
                alt="Procesado por Keycop Payments" 
                className="h-[30px] max-w-[120px] object-contain" 
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label={t.checkout.cardNumber}
                error={errors.card}
                className="sm:col-span-2"
              >
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.card || ""}
                  onChange={(e) => update("card", fmtCard(e.target.value))}
                  placeholder="4242 4242 4242 4242"
                  inputMode="numeric"
                />
              </Field>
              <Field
                label={t.checkout.cardName}
                error={errors.cardName}
                className="sm:col-span-2"
              >
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.cardName || ""}
                  onChange={(e) => update("cardName", e.target.value)}
                  placeholder={t.checkout.cardNamePlaceholder}
                />
              </Field>
              <Field label={t.checkout.exp} error={errors.exp}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.exp || ""}
                  onChange={(e) => update("exp", fmtExp(e.target.value))}
                  placeholder="MM/AA"
                  inputMode="numeric"
                />
              </Field>
              <Field label="CVV" error={errors.cvc}>
                <Input
                  className="h-12 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  type="password"
                  value={form.cvc || ""}
                  onChange={(e) =>
                    update("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  placeholder="***"
                  inputMode="numeric"
                />
              </Field>
              <Field label={t.checkout.notes} className="sm:col-span-2">
                <Textarea
                  className="min-h-28 py-3 min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink shadow-none placeholder:text-ink/[0.48] focus-visible:border-clay-deep focus-visible:ring-2 focus-visible:ring-clay-deep/20 focus-visible:ring-offset-0"
                  value={form.notas || ""}
                  onChange={(e) => update("notas", e.target.value)}
                  placeholder={t.checkout.notesPlaceholder}
                  rows={3}
                />
              </Field>
            </div>
          </div>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <div className="ink-panel rounded-[1.75rem] p-5 text-cream-paper sm:p-7">
            <p className="eyebrow !text-clay">{t.checkout.summaryEyebrow}</p>

            <div className="mt-6 max-h-[340px] space-y-3 overflow-y-auto pr-1">
              {items.map(({ product, qty }) => {
                const data = product[lang];
                
                return (
                  <div key={product.id} className="flex items-start gap-3 rounded-xl border border-cream-paper/10 bg-ink-2 p-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-cream-paper/10">
                       <img src={product.imageUrl} alt={data.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-sm font-bold leading-snug text-cream-paper">
                        {data.name}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex shrink-0 items-center rounded-full border border-cream-paper/20 bg-ink">
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty - 1)}
                            className="grid h-9 w-9 place-items-center rounded-full text-cream-paper/80 transition-colors hover:bg-clay hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-clay"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty + 1)}
                            className="grid h-9 w-9 place-items-center rounded-full text-cream-paper/80 transition-colors hover:bg-clay hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-clay"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-xs font-semibold tabular-nums text-cream-paper">
                          {formatMXN(product.priceMXN * qty)} MXN <span className="text-[0.65rem] font-medium text-cream-paper/70">+ IVA</span>
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(product.id)}
                      className="grid h-8 w-8 shrink-0 place-items-center self-start rounded-full text-cream-paper/70 transition-colors hover:bg-cream-paper/10 hover:text-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-clay"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            <dl className="mt-6 space-y-3 border-t border-cream-paper/[0.15] pt-5 text-sm tabular-nums">
              <div className="flex justify-between gap-3 text-cream-paper/75">
                <dt>{t.cart.subtotal}</dt>
                <dd>{formatMXN(subtotal)} MXN</dd>
              </div>
              <div className="flex justify-between gap-3 text-cream-paper/75">
                <dt>IVA ({Math.round(IVA_RATE * 100)}%)</dt>
                <dd>{formatMXN(iva)} MXN</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-cream-paper/[0.15] pt-4">
                <dt className="display text-base font-semibold text-cream-paper">
                  {t.cart.total}
                </dt>
                <dd className="display text-3xl font-extrabold tabular-nums text-clay">
                  {formatMXN(total)} MXN
                </dd>
              </div>
            </dl>

            <Button
              type="submit"
              variant="cream"
              size="lg"
              className="mt-6 min-h-14 w-full rounded-full bg-clay px-5 font-bold text-ink hover:bg-cream-paper hover:text-ink focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              disabled={loading || items.length === 0}
            >
              {loading ? (
                <>
                  {t.checkout.processing}
                  <Loader2 className="h-4 w-4 animate-spin" />
                </>
              ) : (
                <>
                  {t.checkout.placeOrder}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-cream-paper/70">
              <Lock className="h-3 w-3" />
              {t.checkout.protected}
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
