/**
 * Navbar Component
 * 
 * Fixed navigation bar with:
 * - Logo and brand name
 * - Desktop navigation links with hover animations
 * - Theme toggle button (light/dark mode)
 * - Mobile responsive hamburger menu
 */

"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

// Navigation links configuration
const NAV_LINKS = [
  { href: "#hero", label: "Inicio" },
  { href: "#about", label: "Conócenos" },
  { href: "#services", label: "Servicios" },
  { href: "#contact", label: "Contacto" },
] as const

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)
  const toggleMenu = () => setIsMenuOpen(prev => !prev)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative overflow-hidden rounded-md transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/logo.jpg"
                alt="Triple M Logo"
                width={48}
                height={48}
                className="rounded-md"
                priority
              />
            </div>
            <span className="text-xl font-semibold text-foreground hidden sm:block transition-colors duration-300 group-hover:text-primary">
              Triple M
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-muted-foreground hover:text-primary transition-colors duration-300 font-medium group"
              >
                {link.label}
                {/* Animated underline on hover */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Desktop CTA & Theme Toggle */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Button className=" cursor-pointer bg-primary hover:bg-primary/90 text-primary-foreground rounded-md px-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25">
              Envíanos un mensaje
            </Button>
          </div>

          {/* Mobile: Theme Toggle & Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="p-2 text-foreground hover:bg-muted rounded-md transition-colors duration-300 cursor-pointer"
              onClick={toggleMenu}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {/* Animated hamburger icon */}
              <div className="relative w-6 h-6">
                <Menu 
                  size={24} 
                  className={`absolute inset-0 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
                  }`} 
                />
                <X 
                  size={24} 
                  className={`absolute inset-0 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
                  }`} 
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary hover:bg-muted/50 transition-all duration-300 font-medium px-4 py-3 rounded-md"
                  onClick={closeMenu}
                  style={{ 
                    transform: isMenuOpen ? 'translateX(0)' : 'translateX(-10px)',
                    opacity: isMenuOpen ? 1 : 0,
                    transition: `all 0.3s ease ${index * 50}ms`
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Button className="bg-primary cursor-pointer hover:bg-primary/90 text-primary-foreground rounded-md mt-2 mx-4 transition-all duration-300">
                Envíanos un mensaje
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
