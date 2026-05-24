/**
 * Hero Section Component
 * 
 * Full-screen hero with:
 * - Animated headline and tagline
 * - Call-to-action buttons
 * - Company stats display
 * - Image placeholder with decorative backgrounds
 */

"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
// Company statistics data
const STATS = [
  { value: "10+", label: "Years Experience" },
  { value: "200+", label: "Projects Done" },
  { value: "50+", label: "Happy Clients" },
] as const

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  // Trigger entrance animations on mount
  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-background via-muted/30 to-background dark:from-background dark:via-primary/5 dark:to-background transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Content Column */}
          <div className="space-y-8">
            {/* Tagline & Headline */}
            <div className="space-y-4">
              <span 
                className={`inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-md transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                Somos Triple M
              </span>
              
              <h1 
                className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance transition-all duration-700 delay-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                Soluciones Profesionales Para{" "}
                <span className="text-primary">Crecer tu Negocio</span>
              </h1>
              
              <p 
                className={`text-lg text-muted-foreground max-w-xl leading-relaxed transition-all duration-700 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                Entregamos excelencia en cada proyecto. Proveemos soluciones innovadoras
                hechas a medida para cumplir las necesidades de tu negocio y 
                encaminarlo al éxito.
              </p>
            </div>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-md px-8  transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 group w-full"
              >
                Cotiza tu proyecto ahora
                <ArrowRight 
                  size={18} 
                  className="transition-transform duration-300 group-hover:translate-x-1" 
                />
              </Button>
              {/* <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5 dark:hover:bg-primary/10 rounded-md px-8 transition-all duration-300 hover:scale-105"
              >
                Learn More
              </Button> */}
            </div>

            {/* Stats Row */}
            {/* <div 
              className={`grid grid-cols-3 gap-6 pt-8 border-t border-border transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {STATS.map((stat, index) => (
                <div key={stat.label} className="group cursor-default">
                  <p 
                    className="text-3xl font-bold text-primary transition-transform duration-300 group-hover:scale-110"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div> */}
          </div>

          {/* Image Placeholder Column */}
          <div 
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="aspect-square lg:aspect-[4/3]  rounded-lg flex items-center justify-center transition-all duration-300 hover:border-primary/30 group">
              <div className="text-center">

              <img src="/hero-image.svg" alt="Imagen" 
                className="object-cover w-full h-full rounded-4xl"/>
              </div>
            </div>
            
            {/* Decorative background layers */}
            <div className="absolute -z-10 -top-4 -right-4 w-full h-full bg-secondary/10 dark:bg-secondary/10 rounded-lg" />
            <div className="absolute -z-20 -top-8 -right-8 w-full h-full bg-accent/30 dark:bg-accent/10 rounded-lg" />
            <div className="absolute -z-30 -top-12 -right-12 w-full h-full bg-accent/50 dark:bg-accent/10 rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  )
}
