/**
 * About Section Component
 * 
 * Company information section with:
 * - Image placeholder with decorative accents
 * - Company description and values
 * - Animated highlight list with checkmarks
 * - Intersection Observer for scroll animations
 */

"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle } from "lucide-react"
// Company highlights list
const HIGHLIGHTS = [
  "Profesionales comprometidos con el cliente",
  "Enfocados en soluciones personalizadas",
  "Compromiso con la calidad y entrega a tiempo",
  "Comunicación transparente con el cliente",
] as const

export function AboutSection() {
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
      { threshold: 0.2 }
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
      id="about" 
      className="py-20 md:py-28 bg-card dark:bg-card/50 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image Placeholder */}
          <div 
            className={`relative order-2 lg:order-1 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="aspect-[4/3] bg-muted dark:bg-muted/50 rounded-lg border-2 border-dashed border-border flex items-center justify-center transition-all duration-300 hover:border-primary/30 group">
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-md mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                  <svg
                    className="w-8 h-8 text-primary"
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
                <p className="text-muted-foreground font-medium">About Us Image</p>
                <p className="text-sm text-muted-foreground/70">Recommended: 700x525px</p>
              </div>
            </div>
            
            {/* Decorative accent elements */}
            <div 
              className={`absolute -z-10 top-6 -left-6 w-24 h-24 bg-secondary/30 dark:bg-secondary/20 rounded-md transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`} 
            />
            <div 
              className={`absolute -z-10 -bottom-4 -right-4 w-32 h-32 bg-accent/40 dark:bg-accent/20 rounded-md transition-all duration-700 delay-500 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`} 
            />
          </div>

          {/* Content */}
          <div className="space-y-6 order-1 lg:order-2">
            {/* Section Header */}
            <div className="space-y-4">
              <span 
                className={`inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-md transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                About Us
              </span>
              
              <h2 
                className={`text-3xl sm:text-4xl font-bold text-foreground text-balance transition-all duration-700 delay-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                Building Trust Through Excellence and Integrity
              </h2>
              
              <p 
                className={`text-muted-foreground leading-relaxed transition-all duration-700 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                At Triple M, we believe in creating lasting partnerships with our clients. 
                Founded with a vision to deliver exceptional services, we have grown into 
                a trusted name in the industry. Our team combines expertise with innovation 
                to provide solutions that exceed expectations.
              </p>
              
              <p 
                className={`text-muted-foreground leading-relaxed transition-all duration-700 delay-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                We understand that every business is unique. That&apos;s why we take the time 
                to understand your specific needs and challenges before crafting customized 
                strategies that drive real results.
              </p>
            </div>

            {/* Highlights List */}
            <div className="space-y-3 pt-4">
              {HIGHLIGHTS.map((item, index) => (
                <div 
                  key={index} 
                  className={`flex items-center gap-3 transition-all duration-500 group ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <CheckCircle 
                    className="w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 group-hover:scale-110" 
                    aria-hidden="true"
                  />
                  <span className="text-foreground transition-colors duration-300 group-hover:text-primary">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
