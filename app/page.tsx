/**
 * Home Page
 * 
 * Main landing page composed of modular sections:
 * - Navbar: Fixed navigation with theme toggle
 * - Hero: Introduction with CTAs and stats
 * - About: Company information and highlights
 * - Services: Service offerings grid
 * - Footer: Contact info and links
 */

import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <Footer />
    </main>
  )
}
