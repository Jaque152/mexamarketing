"use server";

import { randomUUID } from "node:crypto";
import { Resend } from "resend";
import { webPlans } from "@/lib/products";
import { renderPurchaseEmail } from "./email-templates";

const API_URL = "https://pagos.keycop.com.mx/api/v1";
const SUPPORT = "support@mexamarketing.com.mx";
const IVA = 16;

export interface CheckoutFormState {
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  empresa?: string;
  rfc?: string;
  direccion: string;
  ciudad: string;
  estado: string;
  cp: string;
  pais: string;
  card: string;
  cardName: string;
  exp: string;
  cvc: string;
  notas?: string;
}

export interface CheckoutItem {
  product: {
    id: string | number;
    priceMXN: number;
    es: { name: string };
    en: { name: string };
  };
  qty: number;
}

type Totals = { subtotal: number; iva: number; total: number };
type Lang = "es" | "en";
export interface CheckoutPayload {
  form: CheckoutFormState;
  items: CheckoutItem[];
  totals: Totals;
  lang: Lang;
}

type CheckoutResult = {
  success: boolean;
  status: "APPROVED" | "DECLINED" | "PENDING" | "UNKNOWN" | "ERROR";
  orderId?: string;
  redirectTo?: string;
  error?: string;
};

type ApiResponse = Record<string, unknown>;

async function keycopPost(path: string, body: object, token?: string): Promise<ApiResponse> {
  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`KEYCOP HTTP ${response.status}`);
  const data: unknown = await response.json();
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Respuesta inválida de KEYCOP");
  }
  return data as ApiResponse;
}

async function getAuthToken(): Promise<string> {
  const email = process.env.KEYCOP_EMAIL;
  const password = process.env.KEYCOP_PASSWORD;
  if (!email || !password) throw new Error("Credenciales no configuradas");
  const data = await keycopPost("/signin", { email, password });
  if (typeof data.authToken !== "string" || !data.authToken) throw new Error("Autenticación inválida");
  return data.authToken;
}

async function tokenizeCard(token: string, form: CheckoutFormState): Promise<string> {
  const [month, year] = form.exp.split("/");
  const data = await keycopPost("/card/tokenizer", {
    cardData: {
      cardNumber: form.card.replace(/\s/g, ""),
      cardholderName: form.cardName.trim(),
      expirationMonth: month,
      expirationYear: year,
    },
  }, token);
  if (typeof data.cardNumberToken !== "string" || !data.cardNumberToken) {
    throw new Error("Tokenización inválida");
  }
  return data.cardNumberToken;
}

function cents(value: number): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) throw new Error("Importe inválido");
  const result = Math.round(value * 100);
  if (!Number.isSafeInteger(result) || Math.abs(value * 100 - result) > 0.000001) throw new Error("Importe inválido");
  return result;
}

function displayedCents(value: number): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) throw new Error("Importe inválido");
  const result = Math.round(value * 100);
  if (!Number.isSafeInteger(result)) throw new Error("Importe inválido");
  return result;
}

function validateItems(items: CheckoutItem[], shown: Totals) {
  if (!Array.isArray(items) || !items.length || items.length > 50) throw new Error("Carrito inválido");
  const seen = new Set<string>();
  const verified = items.map(({ product, qty }) => {
    if (!product || typeof product.id !== "string" || seen.has(product.id) || !Number.isSafeInteger(qty) || qty < 1 || qty > 100) throw new Error("Producto o cantidad inválidos");
    seen.add(product.id);
    const plan = webPlans.find(p => p.id === product.id);
    if (plan) {
      if (cents(product.priceMXN) !== cents(plan.priceMXN)) throw new Error("El precio cambió; actualiza tu carrito");
      return { product: { id: plan.id, priceMXN: plan.priceMXN, es: { name: plan.es.name }, en: { name: plan.en.name } }, qty };
    }
    // Solo habilitar si el negocio acepta abonos de importe libre
    if (process.env.MEXA_ALLOW_CUSTOM_PAYMENTS === "true" && /^custom-payment-\d+$/.test(product.id) && qty === 1) {
      const amount = cents(product.priceMXN);
      const ref = product.es?.name;
      if (amount < 100 || typeof ref !== "string" || !ref.trim() || ref.length > 150 || /[\r\n]/.test(ref)) throw new Error("Abono personalizado inválido");
      return { product: { id: product.id, priceMXN: amount / 100, es: { name: `Abono libre: ${ref.trim()}` }, en: { name: `Open amount payment: ${ref.trim()}` } }, qty: 1 };
    }
    throw new Error("Producto o pago personalizado no autorizado");
  });
  const subtotal = verified.reduce((sum, i) => sum + cents(i.product.priceMXN) * i.qty, 0);
  if (!Number.isSafeInteger(subtotal) || subtotal <= 0 || !Number.isSafeInteger(subtotal * IVA)) throw new Error("Total inválido");
  const tax = Math.round(subtotal * IVA / 100);
  const total = subtotal + tax;
  if (!shown || displayedCents(shown.subtotal) !== subtotal || displayedCents(shown.iva) !== tax || displayedCents(shown.total) !== total) throw new Error("El importe no coincide; actualiza tu carrito");
  return { items: verified, totals: { subtotal: subtotal / 100, iva: tax / 100, total: total / 100 } };
}

const COUNTRY_CODES: Record<string, string> = {
  "México": "MX", MX: "MX", "Estados Unidos": "US", US: "US",
  Colombia: "CO", CO: "CO", Argentina: "AR", AR: "AR", "España": "ES", ES: "ES",
};

function validateForm(form: CheckoutFormState) {
  const required = [form.nombre, form.apellidos, form.email, form.telefono, form.direccion, form.ciudad, form.estado, form.cp, form.pais, form.card, form.cardName, form.exp, form.cvc];
  if (required.some(v => typeof v !== "string" || !v.trim() || v.length > 300)) throw new Error("Revisa los campos obligatorios");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) throw new Error("Correo inválido");
  if (!/^\d{15,19}$/.test(form.card.replace(/\s/g, "")) || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.exp) || !/^\d{3,4}$/.test(form.cvc)) throw new Error("Revisa los datos de pago");
  const country = COUNTRY_CODES[form.pais];
  if (!country || !/^[A-Z]{2}$/.test(country)) throw new Error("País no admitido");
  return country;
}

export async function processCheckout(payload: CheckoutPayload): Promise<CheckoutResult> {
  const lang: Lang = payload?.lang === "en" ? "en" : "es";
  const es = lang === "es";
  let reference: string | undefined;
  let saleRequested = false;
  try {
    const { form } = payload;
    const country = validateForm(form);
    const { items, totals } = validateItems(payload.items, payload.totals);
    reference = `MM-${randomUUID()}`;

    const authToken = await getAuthToken();
    const cardToken = await tokenizeCard(authToken, form);

    const salePayload = {
      amount: totals.total,
      currency: "484",
      reference,
      customerInformation: {
        firstName: form.nombre,
        lastName: form.apellidos,
        email: form.email,
        phone1: form.telefono,
        address1: form.direccion,
        address2: "",
        city: form.ciudad,
        state: form.estado,
        postalCode: form.cp,
        country,
        company: form.empresa || "",
      },
      cardData: { cardNumberToken: cardToken, cvv: form.cvc },
      items: items.map(i => ({ title: i.product[lang].name, amount: i.product.priceMXN, quantity: i.qty, id: String(i.product.id) })),
    };
    saleRequested = true;
    const data = await keycopPost("/sale", salePayload, authToken);
    const status = typeof data.status === "string" ? data.status.toUpperCase() : "";
    if (data.reference !== reference) throw new Error("Referencia de respuesta no coincide");
    if (status === "APPROVED") {
      if (data.amount !== undefined && (typeof data.amount !== "number" && typeof data.amount !== "string" || cents(Number(data.amount)) !== cents(totals.total))) throw new Error("Importe de respuesta no coincide");
      console.info(`[Checkout] Pago aprobado. Referencia: ${reference}`);
      try {
        await enviarCorreos(reference, {
          nombre: form.nombre, apellidos: form.apellidos, email: form.email,
          telefono: form.telefono, empresa: form.empresa, rfc: form.rfc,
        }, items, totals, lang);
      } catch {
        console.error(`[Checkout] Falló la notificación. Referencia: ${reference}`);
      }
      return { success: true, status: "APPROVED", orderId: reference };
    }
    if (status === "DECLINED") return { success: false, status: "DECLINED", orderId: reference, error: es ? "Pago declinado por la pasarela." : "Payment declined by the gateway." };
    return { success: false, status: status === "PENDING" ? "PENDING" : "UNKNOWN", orderId: reference, error: es ? `Pago por confirmar. No vuelvas a pagar hasta consultar con soporte. Referencia: ${reference}` : `Payment not confirmed. Do not pay again before contacting support. Reference: ${reference}` };
  } catch {
    console.warn(`[Checkout] ${saleRequested ? "Resultado por verificar" : "Solicitud no completada"}. Referencia: ${reference ?? "sin asignar"}`);
    return saleRequested
      ? { success: false, status: "UNKNOWN", orderId: reference, error: es ? `Resultado no confirmado. No vuelvas a pagar; consulta con soporte. Referencia: ${reference}` : `Payment outcome unknown. Do not pay again; contact support. Reference: ${reference}` }
      : { success: false, status: "ERROR", error: es ? "No se inició el cobro. Revisa los datos, el carrito o consulta con soporte." : "The charge was not initiated. Check your details or cart, or contact support." };
  }
}

type Customer = Pick<CheckoutFormState, "nombre" | "apellidos" | "email" | "telefono" | "empresa" | "rfc">;
async function enviarCorreos(reference: string, customer: Customer, items: CheckoutItem[], totals: Totals, lang: Lang) {
  if (!process.env.RESEND_API_KEY) {
    console.warn(`[Checkout] Resend no configurado. Referencia: ${reference}`);
    return;
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const es = lang === "es";
  const from = `Mexa Marketing <${SUPPORT}>`;
  for (const audience of ["client", "admin"] as const) {
    try {
      const result = await resend.emails.send({
        from,
        to: audience === "client" ? customer.email : SUPPORT,
        replyTo: audience === "client" ? SUPPORT : customer.email,
        subject: audience === "client" ? (es ? `Gracias por tu compra | ${reference}` : `Thank you for your purchase | ${reference}`) : (es ? `Nueva venta aprobada | ${reference}` : `New approved sale | ${reference}`),
        html: renderPurchaseEmail(reference, customer, items, totals, lang, audience),
      });
      if (result.error) console.warn(`[Checkout] Correo ${audience} no enviado. Referencia: ${reference}`);
    } catch {
      console.warn(`[Checkout] Correo ${audience} no enviado. Referencia: ${reference}`);
    }
  }
}
