"use server";

import { Resend } from "resend";
import { renderContactEmail } from "./email-templates";

export interface ContactFormState {
  nombre: string;
  correo: string;
  telefono: string;
  asunto: string;
  mensaje: string;
}

export interface ContactPayload {
  form: ContactFormState;
  lang: "es" | "en";
}

export async function processContact(payload: ContactPayload) {
  try {
    // ======================================================
    // VALIDAR RESEND API KEY
    // ======================================================

    if (!process.env.RESEND_API_KEY) {
      console.error("❌ RESEND_API_KEY no está configurada.");

      return {
        success: false,
        error: "RESEND_API_KEY no está configurada en el servidor.",
      };
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { form, lang } = payload;

    const adminEmail = "support@mexamarketing.com.mx";
    const senderEmail = "Mexa Marketing <support@mexamarketing.com.mx>";

    console.log("==========================================");
    console.log("📨 NUEVO FORMULARIO DE CONTACTO");
    console.log("Nombre:", form.nombre);
    console.log("Correo:", form.correo);
    console.log("Teléfono:", form.telefono);
    console.log("Asunto:", form.asunto);
    console.log("==========================================");

    // ======================================================
    // TEXTOS
    // ======================================================

    const texts = {
      es: {
        subjectClient: "Hemos recibido tu mensaje - Mexa Marketing",
        subjectAdmin: `Nuevo mensaje de contacto: ${form.nombre}`,
        title: "¡Gracias por contactarnos!",
        hello: "Hola",
        intro:
          "Hemos recibido tu mensaje. Revisaremos los detalles de tu proyecto y nos pondremos en contacto contigo lo antes posible para enviarte una propuesta personalizada.",
        details: "Detalles de tu mensaje:",
        name: "Nombre:",
        email: "Email:",
        phone: "Teléfono:",
        subject: "Asunto:",
        message: "Mensaje:",
        footer: "Mexa Marketing — Estudio Digital CDMX.",
      },

      en: {
        subjectClient: "We have received your message - Mexa Marketing",
        subjectAdmin: `New contact message: ${form.nombre}`,
        title: "Thank you for reaching out!",
        hello: "Hello",
        intro:
          "We have received your message. We will review your project details and get back to you as soon as possible with a custom proposal.",
        details: "Your message details:",
        name: "Name:",
        email: "Email:",
        phone: "Phone:",
        subject: "Subject:",
        message: "Message:",
        footer: "Mexa Marketing — Digital Studio CDMX.",
      },
    };

    const t = texts[lang] || texts.es;

    // ======================================================
    // CUERPO DEL CORREO
    // ======================================================

    const emailBody = renderContactEmail(form, lang, "client");
    const adminEmailBody = renderContactEmail(form, lang, "admin");

    // ======================================================
    // ENVIAR CORREO AL CLIENTE
    // ======================================================

    console.log(
      `[Contact] 📤 Enviando confirmación al cliente: ${form.correo}`
    );

    const clientRes = await resend.emails.send({
      from: senderEmail,
      to: [form.correo],
      subject: t.subjectClient,
      html: emailBody,
      replyTo: adminEmail,
    });

    console.log(
      "[Contact] Respuesta Resend cliente:",
      JSON.stringify(clientRes, null, 2)
    );

    if (clientRes.error) {
      console.error(
        "❌ Error Resend (Cliente):",
        clientRes.error
      );

      return {
        success: false,
        error:
          clientRes.error.message ||
          "No fue posible enviar el correo de confirmación al cliente.",
      };
    }

    console.log(
      "✅ Correo al cliente enviado correctamente.",
      clientRes.data?.id
    );

    // ======================================================
    // ENVIAR CORREO A mexamarketing 
    // ======================================================

    console.log(
      `[Contact] 📤 Enviando alerta al administrador: ${adminEmail}`
    );

    const adminRes = await resend.emails.send({
      from: senderEmail,
      to: [adminEmail],
      subject: t.subjectAdmin,

      html: adminEmailBody,
      replyTo: form.correo,
    });

    console.log(
      "[Contact] Respuesta Resend admin:",
      JSON.stringify(adminRes, null, 2)
    );

    if (adminRes.error) {
      console.error(
        "❌ Error Resend (Admin):",
        adminRes.error
      );

      return {
        success: false,
        error:
          adminRes.error.message ||
          "No fue posible enviar el correo al administrador.",
      };
    }

    console.log(
      "✅ Correo al administrador enviado correctamente.",
      adminRes.data?.id
    );

    // ======================================================
    // RESULTADO
    // ======================================================

    return {
      success: true,
    };
  } catch (error: unknown) {
    console.error(
      "❌ Error general en processContact:",
      error
    );

    const errorMessage =
      error instanceof Error
        ? error.message
        : "Ocurrió un error desconocido";

    return {
      success: false,
      error: errorMessage,
    };
  }
}