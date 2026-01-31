import Image from "next/image"
import { Heart, Users, Shield, Sparkles } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Empatía",
    description: "Escuchamos y comprendemos cada situación con sensibilidad y respeto.",
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Trabajamos juntos para crear redes de apoyo sólidas y duraderas.",
  },
  {
    icon: Shield,
    title: "Confidencialidad",
    description: "Tu información personal está protegida y tratada con total discreción.",
  },
  {
    icon: Sparkles,
    title: "Esperanza",
    description: "Creemos en el potencial de cada persona para superar adversidades.",
  },
]

export function AboutSection() {
  return (
    <section id="nosotros" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/team-about.jpg"
                alt="Nuestro equipo de trabajo"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/20 rounded-2xl -z-10" />
          </div>

          <div>
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              Sobre Nosotros
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Más de 10 años transformando vidas
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              En <strong className="text-foreground">Manos Unidas</strong>, creemos que todos merecen una oportunidad. 
              Desde 2014, hemos trabajado incansablemente para conectar a personas en situaciones difíciles 
              con los recursos, el apoyo y la orientación que necesitan.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nuestro equipo está compuesto por profesionales comprometidos: trabajadores sociales, 
              psicólogos, abogados y voluntarios que dedican su tiempo y corazón a hacer una diferencia real.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <value.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
