/** Presentación de correos transaccionales. Sin llamadas externas ni dependencias. */
type Lang = "es" | "en";
type Audience = "client" | "admin";
type ContactDetails = { nombre: string; correo: string; telefono: string; asunto: string; mensaje: string };
type CustomerDetails = { nombre: string; apellidos: string; email: string; telefono: string; empresa?: string; rfc?: string };
type LineItem = { product: { priceMXN: number; es: { name: string }; en: { name: string } }; qty: number };
type Totals = { subtotal: number; iva: number; total: number };

const BRAND = { lime: "#C8F45D", ink: "#151713", cream: "#F7F7F0", green: "#386000", sand: "#E3E6DC", muted: "#565D51" };
const SUPPORT = "support@mexamarketing.com.mx";
const SITE = "https://mexamarketing.com.mx";

function esc(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] ?? c));
}
const safe = (value: unknown) => esc(value || "—");
const multiline = (value: unknown) => esc(value).replace(/\r\n|\r|\n/g, "<br>");
function money(value: number, lang: Lang) {
  return esc(new Intl.NumberFormat(lang === "en" ? "en-US" : "es-MX", { style: "currency", currency: "MXN", currencyDisplay: "narrowSymbol" }).format(value)) + " MXN";
}
function row(label: string, value: unknown) {
  return `<tr><td valign="top" style="padding:10px 0;border-bottom:1px solid ${BRAND.sand};font-size:13px;color:${BRAND.muted};width:35%">${esc(label)}</td><td valign="top" style="padding:10px 0 10px 12px;border-bottom:1px solid ${BRAND.sand};font-size:14px;color:${BRAND.ink};font-weight:600;word-break:break-word;overflow-wrap:anywhere">${safe(value)}</td></tr>`;
}
function details(title: string, rows: string) {
  return `<h2 style="margin:28px 0 12px;font-size:18px;line-height:1.3;color:${BRAND.ink}">${esc(title)}</h2><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${BRAND.cream};border:1px solid ${BRAND.sand};border-radius:12px"><tr><td style="padding:8px 16px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed">${rows}</table></td></tr></table>`;
}
function paragraph(text: string) {
  return `<p style="margin:0 0 14px;color:${BRAND.muted};font-size:15px;line-height:1.65">${text}</p>`;
}
function shell(lang: Lang, audience: Audience, label: string, title: string, body: string) {
  const es = lang === "es";
  const action = audience === "admin" ? (es ? "Abrir sitio web" : "Open website") : (es ? "Visitar Mexa Marketing" : "Visit Mexa Marketing");
  return `<!doctype html><html lang="${lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title></head><body style="margin:0;padding:0;background:${BRAND.cream};font-family:Arial,Helvetica,sans-serif;color:${BRAND.ink}">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="${BRAND.cream}"><tr><td align="center" style="padding:24px 12px">
  <!--[if mso]><table role="presentation" width="600" align="center"><tr><td><![endif]-->
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#FFFFFF" style="max-width:600px;border:1px solid ${BRAND.sand};border-radius:18px">
  <tr><td bgcolor="${BRAND.lime}" height="6" style="font-size:0;line-height:0;border-radius:18px 18px 0 0">&nbsp;</td></tr>
  <tr><td bgcolor="${BRAND.ink}" style="padding:25px 26px 30px;color:#FFFFFF">
    <table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td bgcolor="${BRAND.lime}" align="center" valign="middle" width="44" height="44" style="border-radius:10px;font-size:28px;font-weight:bold;color:${BRAND.ink}">M</td><td style="padding-left:12px"><span style="font-size:27px;font-weight:800;letter-spacing:-1px;line-height:1;color:#FFFFFF">mexa</span><br><span style="font-size:9px;letter-spacing:2px;font-weight:bold;color:${BRAND.lime}">MARKETING</span></td></tr></table>
    <p style="margin:30px 0 10px;color:${BRAND.lime};font-size:11px;letter-spacing:2px;font-weight:bold;text-transform:uppercase">${esc(label)}</p>
    <h1 style="margin:0;font-size:32px;line-height:1.15;letter-spacing:-1px;color:#FFFFFF;font-weight:800;word-break:break-word">${esc(title)}</h1>
  </td></tr>
  <tr><td style="padding:28px 26px 32px">${body}
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:26px"><tr><td bgcolor="${BRAND.lime}" style="border-radius:30px;mso-padding-alt:14px 22px"><a href="${SITE}" style="display:inline-block;padding:14px 22px;font-size:14px;font-weight:bold;color:${BRAND.ink};text-decoration:none">${action} &rarr;</a></td></tr></table>
  </td></tr>
  <tr><td bgcolor="${BRAND.cream}" style="padding:22px 26px;border-top:1px solid ${BRAND.sand};border-radius:0 0 18px 18px;font-size:12px;line-height:1.8;color:${BRAND.muted};word-break:break-word"><strong style="color:${BRAND.ink}">Mexa Marketing</strong> &middot; ${es ? "Estudio digital · CDMX" : "Digital studio · Mexico City"}<br><a href="mailto:${SUPPORT}" style="color:${BRAND.green};text-decoration:underline">${SUPPORT}</a><br><a href="${SITE}" style="color:${BRAND.green};text-decoration:underline">mexamarketing.com.mx</a></td></tr>
  </table><!--[if mso]></td></tr></table><![endif]-->
  </td></tr></table></body></html>`;
}

export function renderContactEmail(form: ContactDetails, lang: Lang, audience: Audience) {
  const es = lang !== "en";
  const admin = audience === "admin";
  const title = admin ? (es ? "Nuevo mensaje de contacto" : "New contact message") : (es ? "¡Gracias por contactarnos!" : "Thank you for reaching out!");
  const label = admin ? (es ? "Administración / Contacto" : "Administration / Contact") : (es ? "Mensaje recibido" : "Message received");
  const intro = admin ? (es ? "Se recibió una nueva solicitud a través del formulario del sitio. Revisa los datos y da seguimiento al contacto." : "A new inquiry was submitted through the website. Review the details and follow up with the contact.") : (es ? "Hemos recibido tu mensaje. Revisaremos los detalles de tu proyecto y nos pondremos en contacto contigo lo antes posible para enviarte una propuesta personalizada." : "We have received your message. We will review your project details and get back to you as soon as possible with a custom proposal.");
  const body = (admin ? "" : paragraph(`${es ? "Hola" : "Hello"} <strong style="color:${BRAND.ink}">${esc(form.nombre)}</strong>,`)) + paragraph(intro)
    + details(es ? "Datos del contacto" : "Contact details", row(es ? "Nombre" : "Name", form.nombre) + row(es ? "Correo" : "Email", form.correo) + row(es ? "Teléfono" : "Phone", form.telefono) + row(es ? "Asunto" : "Subject", form.asunto))
    + `<h2 style="font-size:18px;margin:24px 0 12px;color:${BRAND.ink}">${es ? "Mensaje" : "Message"}</h2><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed;background:${BRAND.cream};border:1px solid ${BRAND.sand};border-left:4px solid ${BRAND.lime};border-radius:10px"><tr><td style="padding:16px;font-size:14px;line-height:1.65;word-break:break-word;overflow-wrap:anywhere;color:${BRAND.ink}">${multiline(form.mensaje)}</td></tr></table>`;
  return shell(es ? "es" : "en", audience, label, title, body);
}

/** Usar únicamente cuando el pago ya se ha confirmado por un mecanismo confiable. */
export function renderPurchaseEmail(orderId: string, customer: CustomerDetails, items: LineItem[], totals: Totals, lang: Lang, audience: Audience) {
  const es = lang !== "en";
  const locale = es ? "es" : "en";
  const admin = audience === "admin";
  const label = admin ? (es ? "Administración / Ventas" : "Administration / Sales") : (es ? "Confirmación de pedido" : "Order confirmation");
  const title = admin ? (es ? "Nueva venta aprobada" : "New approved sale") : (es ? "¡Gracias por tu compra!" : "Thank you for your purchase!");
  const intro = admin ? (es ? "Se ha registrado una venta aprobada. Revisa el resumen para dar seguimiento al pedido." : "An approved sale has been recorded. Review the summary to follow up on the order.") : (es ? "Tu pago ha sido procesado exitosamente. Hemos recibido tu solicitud para iniciar tu proyecto digital." : "Your payment has been successfully processed. We have received your request to start your digital project.");
  const lines = items.map(i => `<tr><td valign="top" style="padding:14px 4px 14px 0;border-bottom:1px solid ${BRAND.sand};font-size:14px;word-break:break-word">${esc(i.product[locale].name)}<br><span style="font-size:12px;color:${BRAND.muted}">${es ? "Cantidad" : "Quantity"}: ${esc(i.qty)}</span></td><td align="right" valign="top" style="padding:14px 0 14px 4px;border-bottom:1px solid ${BRAND.sand};font-size:14px;font-weight:bold;word-break:break-word">${money(i.product.priceMXN * i.qty, locale)}</td></tr>`).join("");
  const amountRow = (name: string, amount: number) => `<tr><td style="padding:8px 0;font-size:13px;color:${BRAND.muted}">${name}</td><td align="right" style="padding:8px 0;font-size:14px;font-weight:bold;color:${BRAND.ink}">${money(amount, locale)}</td></tr>`;
  const body = (admin ? "" : paragraph(`${es ? "Hola" : "Hello"} <strong style="color:${BRAND.ink}">${esc(customer.nombre)}</strong>,`)) + paragraph(intro)
    + `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="${BRAND.lime}" style="border-radius:12px;margin-top:22px"><tr><td style="padding:18px 20px;color:${BRAND.ink}"><span style="font-size:11px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">${es ? "Pago aprobado" : "Payment approved"}</span><br><strong style="font-size:29px;line-height:1.5;word-break:break-word">${money(totals.total, locale)}</strong><br><span style="font-size:13px">${es ? "Folio" : "Order reference"}: ${esc(orderId)}</span></td></tr></table>`
    + `<h2 style="margin:28px 0 12px;font-size:18px;color:${BRAND.ink}">${es ? "Resumen de compra" : "Order summary"}</h2><table width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed;color:${BRAND.ink}"><thead><tr><th align="left" width="55%" style="padding:10px 0;color:${BRAND.muted};font-size:11px;border-bottom:1px solid ${BRAND.sand}">${es ? "SERVICIO" : "SERVICE"}</th><th align="right" style="padding:10px 0;color:${BRAND.muted};font-size:11px;border-bottom:1px solid ${BRAND.sand}">${es ? "IMPORTE" : "AMOUNT"}</th></tr></thead><tbody>${lines}${amountRow("Subtotal", totals.subtotal)}${amountRow(es ? "IVA" : "Tax", totals.iva)}<tr><td style="border-top:1px solid ${BRAND.sand};padding:14px 0;font-size:15px;font-weight:bold">${es ? "Total pagado" : "Total paid"}</td><td align="right" style="border-top:1px solid ${BRAND.sand};padding:14px 0;font-size:18px;font-weight:bold;color:${BRAND.green};word-break:break-word">${money(totals.total, locale)}</td></tr></tbody></table>`
    + details(es ? "Datos del cliente" : "Customer details", row(es ? "Nombre" : "Name", `${customer.nombre} ${customer.apellidos}`.trim()) + row(es ? "Correo" : "Email", customer.email) + row(es ? "Teléfono" : "Phone", customer.telefono) + row(es ? "Empresa" : "Company", customer.empresa) + row(es ? "RFC" : "Tax ID", customer.rfc));
  return shell(locale, audience, label, title, body);
}
