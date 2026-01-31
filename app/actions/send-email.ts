import emailjs from "@emailjs/browser"

type EmailData = {
  from_name: string
  from_email: string
  telefono: string
  tipoAyuda: string
  mensaje: string
  reply_to?: string          // ← opcional, pero lo agregamos
}

export async function sendEmail(data: EmailData) {
  const serviceId  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  const publicKey  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

  console.log("EmailJS Config:", { serviceId, templateId, publicKey })

  if (!serviceId || !templateId || !publicKey) {
    return {
      success: false,
      error: "Faltan las credenciales de EmailJS (revisa tu .env.local)",
    }
  }

  // ← Aquí está el cambio principal
  const templateParams = {
    ...data,                             // trae from_name, from_email, telefono, tipoAyuda, mensaje
    reply_to: data.from_email.trim(),    // ← clave para auto-reply y reply-to
  }

  try {
    const result = await emailjs.send(
      serviceId,
      templateId,
      templateParams,   // ← usamos el objeto extendido
      publicKey
    )

    console.log("EmailJS Success:", result.status, result.text)

    return { success: true }
  } catch (error) {
    console.error("EmailJS Error completo:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}