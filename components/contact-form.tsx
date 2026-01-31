"use client"

import React from "react"

import { useRef, useState } from "react"
import { sendEmail } from "@/app/actions/send-email"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react"

type FormStatus = "idle" | "loading" | "success" | "error"

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [formStatus, setFormStatus] = useState<FormStatus>("idle")
  const [errorMessage, setErrorMessage] = useState("")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormStatus("loading")
    setErrorMessage("")

    if (!formRef.current) return

    const formData = new FormData(formRef.current)
    const data = {
      from_name: formData.get("from_name") as string,
      from_email: formData.get("from_email") as string,
      telefono: formData.get("telefono") as string || "No proporcionado",
      tipoAyuda: formData.get("tipoAyuda") as string,
      mensaje: formData.get("mensaje") as string,
    }

    const result = await sendEmail(data)

    if (result.success) {
      setFormStatus("success")
      formRef.current.reset()
    } else {
      setFormStatus("error")
      setErrorMessage(result.error || "Error al enviar el mensaje")
    }
  }

  return (
    <section id="contacto" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              Contáctanos
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Estamos aquí para escucharte
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Si estás pasando por una situación difícil o conoces a alguien que necesita ayuda, 
              no dudes en contactarnos. Tu mensaje es confidencial y será atendido por nuestro 
              equipo de profesionales.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Email</h3>
                  <p className="text-muted-foreground">amiracenterfundation@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Teléfono</h3>
                  <p className="text-muted-foreground">+1 (800) 12*-(----)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Dirección</h3>
                  <p className="text-muted-foreground">Av. Principal 123, Ciudad</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-lg">
            {formStatus === "success" ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">¡Mensaje Enviado!</h3>
                <p className="text-muted-foreground mb-6">
                  Gracias por contactarnos. Nuestro equipo revisará tu mensaje y te responderá a la brevedad.
                </p>
                <Button onClick={() => setFormStatus("idle")}>Enviar otro mensaje</Button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="from_name">Nombre completo *</Label>
                    <Input
                      id="from_name"
                      name="from_name"
                      placeholder="Tu nombre"
                      required
                      disabled={formStatus === "loading"}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="from_email">Correo electrónico *</Label>
                    <Input
                      id="from_email"
                      name="from_email"
                      type="email"
                      placeholder="tu@email.com"
                      required
                      disabled={formStatus === "loading"}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="telefono">Teléfono</Label>
                    <Input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      placeholder="+1 (123) 456-7890"
                      disabled={formStatus === "loading"}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tipoAyuda">Tipo de ayuda *</Label>
                    <Select name="tipoAyuda" required disabled={formStatus === "loading"}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona una opción" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="alimentaria">Ayuda alimentaria</SelectItem>
                        <SelectItem value="economica">Apoyo económico</SelectItem>
                        <SelectItem value="psicologica">Apoyo psicológico</SelectItem>
                        <SelectItem value="legal">Asesoría legal</SelectItem>
                        <SelectItem value="vivienda">Vivienda</SelectItem>
                        <SelectItem value="salud">Servicios de salud</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensaje">Cuéntanos tu situación *</Label>
                  <Textarea
                    id="mensaje"
                    name="mensaje"
                    placeholder="Describe brevemente tu situación o inquietud. Toda la información es confidencial."
                    rows={5}
                    required
                    disabled={formStatus === "loading"}
                  />
                </div>

                {formStatus === "error" && (
                  <div className="flex items-center gap-2 p-4 bg-destructive/10 text-destructive rounded-lg">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm">{errorMessage || "Hubo un error al enviar tu mensaje. Por favor, intenta de nuevo."}</p>
                  </div>
                )}

                <Button type="submit" className="w-full" size="lg" disabled={formStatus === "loading"}>
                  {formStatus === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Enviar Mensaje
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Al enviar este formulario, aceptas nuestra política de privacidad. Tu información será tratada de forma confidencial.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
