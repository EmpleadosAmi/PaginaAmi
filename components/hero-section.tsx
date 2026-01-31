"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import { useState } from "react"

export function HeroSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  return (
    <section id="inicio" className="relative min-h-screen pt-16">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-helping.jpg"
          alt="Voluntarios ayudando en comunidad"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          <div className="text-center lg:text-left">
            <span className="inline-block px-4 py-2 bg-primary/20 text-primary-foreground rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              Juntos Podemos Hacer la Diferencia
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 text-balance">
              Transformando Vidas, Construyendo Esperanza
            </h1>
            <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Somos una organización dedicada a brindar apoyo integral a personas y familias en situaciones de vulnerabilidad. Tu historia importa, estamos aquí para escucharte.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" asChild className="text-base">
                <Link href="#contacto">
                  Cuéntanos tu Situación
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={() => setIsVideoPlaying(true)}
              >
                <Play className="w-4 h-4 mr-2" />
                Ver Nuestro Trabajo
              </Button>
            </div>
          </div>

          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
  {isVideoPlaying ? (
    <iframe
      src="https://www.youtube.com/embed/IV4nXi7nRms?autoplay=1&mute=1"
      title="Video institucional"
      className="absolute inset-0 w-full h-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
            ) : (
              <>
                <Image
                  src="/images/community-support.jpg"
                  alt="Comunidad unida"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center">
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="w-20 h-20 bg-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                    aria-label="Reproducir video"
                  >
                    <Play className="w-8 h-8 text-primary-foreground ml-1" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full">
          <path
            d="M0 120L60 105C120 90 240 60 360 52.5C480 45 600 60 720 67.5C840 75 960 75 1080 67.5C1200 60 1320 45 1380 37.5L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  )
}
