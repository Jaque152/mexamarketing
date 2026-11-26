"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ChevronsRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { useCart } from "@/lib/cart-context";
import { ProductPlan } from "@/lib/products";

type Fields = "nombre" | "correo" | "referencia" | "monto";
type FormState = Record<Fields, string>;

const EMPTY: FormState = {
  nombre: "",
  correo: "",
  referencia: "",
  monto: "",
};

export function PagoPersonalizadoClient() {
  const { t } = useLanguage();
  const { add, open } = useCart();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const update = (k: Fields, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.nombre.trim()) e.nombre = t.customPayment.errName;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.correo)) e.correo = t.customPayment.errEmail;
    if (!form.referencia.trim()) e.referencia = t.customPayment.errRef;
    
    const amountVal = parseFloat(form.monto);
    if (isNaN(amountVal) || amountVal <= 0) e.monto = t.customPayment.errAmount;

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    const customProduct: ProductPlan = {
      id: `custom-payment-${Date.now()}`,
      priceMXN: parseFloat(form.monto),
      taxIncluded: false,
      currency: "MXN + IVA",
      // Imagen actualizada a una temática de software/código
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80", 
      es: {
        name: `${form.referencia}`,
        description: `Pago personalizado. Nombre: ${form.nombre} | Correo: ${form.correo}`,
        features: ["Pago personalizado", "Procesamiento seguro"],
      },
      en: {
        name: `${form.referencia}`,
        description: `Custom payment. Name: ${form.nombre} | Email: ${form.correo}`,
        features: ["Custom payment", "Secure processing"],
      },
    };

    add(customProduct);
    open();
    
    toast.success(t.customPayment.toastAdded);
    setForm(EMPTY);
  };

  return (
    <section className="relative isolate min-h-[calc(100vh-68px)] overflow-hidden border-b border-sand bg-cream py-12 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-52 -left-44 -z-10 h-[540px] w-[540px] rounded-full border border-sand-deep" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-80 w-80 rounded-full border border-sand-deep" />

      <div className="mx-auto grid max-w-[1320px] gap-8 container-px lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
        
        {/* LADO IZQUIERDO: Títulos */}
        <div className="relative isolate min-w-0 overflow-hidden rounded-[2rem] bg-ink p-7 text-cream-paper sm:p-10 lg:p-12">
          <div aria-hidden="true" className="absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full border border-clay/20" />
          <div aria-hidden="true" className="mb-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-clay text-ink"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M4 19V5l8 8 8-8v14" /></svg></div>
          <h1 className="display break-words text-[clamp(2.4rem,4.8vw,4.8rem)] font-extrabold leading-[1.02] text-cream-paper">
            {t.customPayment.title1}
            <br />
            <span className="text-clay">{t.customPayment.title2}</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-cream-paper/80 sm:text-lg">
            {t.customPayment.desc}
          </p>
        </div>

        {/* LADO DERECHO: Formulario */}
        <div className="relative min-w-0 overflow-hidden rounded-[2rem] border border-sand bg-cream-paper p-5 shadow-sm sm:p-9">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-clay" />
          
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-ink">
                  {t.customPayment.nameLabel}
                </label>
                <input
                  type="text"
                  value={form.nombre}
                  onChange={(e) => update("nombre", e.target.value)}
                  className="h-12 w-full min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink outline-none transition-colors focus:border-clay-deep focus:ring-2 focus:ring-clay-deep/20"
                />
                {errors.nombre && <p className="mt-2 text-xs font-medium text-destructive">{errors.nombre}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-ink">
                  {t.customPayment.emailLabel}
                </label>
                <input
                  type="email"
                  value={form.correo}
                  onChange={(e) => update("correo", e.target.value)}
                  className="h-12 w-full min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink outline-none transition-colors focus:border-clay-deep focus:ring-2 focus:ring-clay-deep/20"
                />
                {errors.correo && <p className="mt-2 text-xs font-medium text-destructive">{errors.correo}</p>}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-ink">
                {t.customPayment.refLabel}
              </label>
              <input
                type="text"
                value={form.referencia}
                onChange={(e) => update("referencia", e.target.value)}
                className="h-12 w-full min-w-0 rounded-xl border border-sand-deep bg-cream px-4 text-base text-ink outline-none transition-colors focus:border-clay-deep focus:ring-2 focus:ring-clay-deep/20"
              />
              {errors.referencia && <p className="mt-2 text-xs font-medium text-destructive">{errors.referencia}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-ink">
                {t.customPayment.amountLabel}
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-clay-deep">$</span>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={form.monto}
                  onChange={(e) => update("monto", e.target.value)}
                  className="h-16 w-full min-w-0 rounded-xl border border-sand-deep bg-cream pl-10 pr-4 text-2xl font-bold tabular-nums text-ink outline-none transition-colors focus:border-clay-deep focus:ring-2 focus:ring-clay-deep/20"
                />
              </div>
              {errors.monto && <p className="mt-2 text-xs font-medium text-destructive">{errors.monto}</p>}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="group flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-clay px-5 py-3 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-cream-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay-deep"
              >
                {t.customPayment.button}
                <ChevronsRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="space-y-1 border-t border-sand pt-5 text-center text-xs leading-relaxed text-ink/[0.65]">
              <p>{t.customPayment.note1}</p>
              <p>{t.customPayment.note2}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
