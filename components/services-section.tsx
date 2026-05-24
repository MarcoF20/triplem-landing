/**
 * Services Section Component
 * 
 * Displays company services in a grid layout with:
 * - Animated service cards with icons
 * - Image placeholders for service visuals
 * - CTA button for viewing all services
 * - Intersection Observer for scroll animations
 */

"use client"

import { useEffect, useRef, useState } from "react"
import { Briefcase, LineChart, Users, Shield, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Service offerings configuration
const SERVICES = [
  {
    icon: Briefcase,
    title: "Business Consulting",
    description:
      "Strategic guidance to help your business navigate challenges and capitalize on opportunities for growth.",
  },
  {
    icon: LineChart,
    title: "Financial Planning",
    description:
      "Comprehensive financial strategies designed to optimize resources and maximize your return on investment.",
  },
  {
    icon: Users,
    title: "Team Development",
    description:
      "Build high-performing teams through training, coaching, and organizational development initiatives.",
  },
  {
    icon: Shield,
    title: "Risk Management",
    description:
      "Identify, assess, and mitigate potential risks to protect your business and ensure long-term stability.",
  },
] as const

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Observe section visibility for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const currentRef = sectionRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  return (
    <section 
      ref={sectionRef}
      id="services" 
      className="py-20 md:py-28 bg-muted/30 dark:bg-muted/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className={`inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-md mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Our Services
          </span>
          
          <h2 
            className={`text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Comprehensive Solutions for Your Success
          </h2>
          
          <p 
            className={`text-muted-foreground leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            We offer a wide range of professional services tailored to meet your business 
            objectives and drive sustainable growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card
                key={service.title}
                className={`bg-card dark:bg-card/80 border-border hover:border-primary/30 rounded-lg group cursor-pointer transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                    <IconComponent 
                      className="w-6 h-6 text-primary transition-colors duration-300 group-hover:text-primary-foreground" 
                      aria-hidden="true"
                    />
                  </div>
                  <CardTitle className="text-xl text-foreground transition-colors duration-300 group-hover:text-primary">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Image Placeholders Row */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((num, index) => (
            <div
              key={num}
              className={`aspect-video bg-card dark:bg-card/50 rounded-lg border-2 border-dashed border-border flex items-center justify-center transition-all duration-500 hover:border-primary/30 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${700 + index * 100}ms` }}
            >
              <div className="text-center p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-md mx-auto mb-3 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p className="text-muted-foreground text-sm font-medium">Service Image {num}</p>
                <p className="text-xs text-muted-foreground/70">400x225px</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div 
          className={`text-center mt-12 transition-all duration-700 delay-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-md px-8 gap-2 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 group"
          >
            View All Services
            <ArrowRight 
              size={18} 
              className="transition-transform duration-300 group-hover:translate-x-1" 
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </section>
  )
}
