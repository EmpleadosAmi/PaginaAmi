"use client"

import Image from "next/image"
import { useState } from "react"

const impactAreas = [
  {
    id: 1,
    title: "Apoyo Alimentario",
    description: "Distribuimos más de 50,000 comidas mensuales a familias necesitadas en nuestra comunidad.",
    image: "/images/food-donation.jpg",
    stat: "50,000+",
    statLabel: "comidas al mes",
  },
  {
    id: 2,
    title: "Acompañamiento a Adultos Mayores",
    description: "Brindamos compañía, asistencia y cuidado a personas de la tercera edad que viven solas.",
    image: "/images/elderly-care.jpg",
    stat: "2,500+",
    statLabel: "adultos mayores",
  },
  {
    id: 3,
    title: "Red de Apoyo Comunitario",
    description: "Conectamos a personas con recursos locales, servicios de salud y oportunidades de empleo.",
    image: "/images/community-support.jpg",
    stat: "15,000+",
    statLabel: "familias asistidas",
  },
]

const stats = [
  { value: "10+", label: "Años de servicio" },
  { value: "50K+", label: "Personas ayudadas" },
  { value: "500+", label: "Voluntarios activos" },
  { value: "25", label: "Comunidades" },
]

export function ImpactSection() {
  const [activeArea, setActiveArea] = useState(impactAreas[0])

  return (
    <section id="impacto" className="py-20 lg:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
            Nuestro Impacto
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Haciendo una diferencia real
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cada número representa una historia de superación, una familia unida, una vida transformada.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-2xl p-6 text-center border border-border hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={activeArea.image || "/placeholder.svg"}
              alt={activeArea.title}
              fill
              className="object-cover transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
              <div className="text-3xl font-bold">{activeArea.stat}</div>
              <div className="text-primary-foreground/80">{activeArea.statLabel}</div>
            </div>
          </div>

          <div className="space-y-4">
            {impactAreas.map((area) => (
              <button
                key={area.id}
                onClick={() => setActiveArea(area)}
                className={`w-full text-left p-6 rounded-xl border transition-all ${
                  activeArea.id === area.id
                    ? "bg-primary text-primary-foreground border-primary shadow-lg"
                    : "bg-card text-foreground border-border hover:border-primary/50"
                }`}
              >
                <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
                <p
                  className={`text-sm ${
                    activeArea.id === area.id ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  {area.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
