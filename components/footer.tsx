/**
 * Footer Component
 * 
 * Site footer with:
 * - Company branding and description
 * - Quick navigation links
 * - Services list
 * - Contact information (email, phone, Facebook, address)
 * - Copyright and legal links
 * - Intersection Observer for scroll animations
 */

"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Mail, Phone, Facebook, MapPin } from "lucide-react"

// Navigation links
const QUICK_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const

// Services list
const SERVICES = [
  "Business Consulting",
  "Financial Planning",
  "Team Development",
  "Risk Management",
] as const

// Contact information (hardcoded for now)
const CONTACT_INFO = {
  email: "info@triplem.com",
  phone: "+1 (234) 567-890",
  facebook: "facebook.com/TripleMWeb",
  facebookUrl: "https://facebook.com/TripleMWeb",
  address: "Tijuana, Baja California.",
} as const

export function Footer() {
  const [isVisible, setIsVisible] = useState(false)
  const footerRef = useRef<HTMLElement>(null)

  // Observe footer visibility for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const currentRef = footerRef.current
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
    <footer 
      ref={footerRef}
      id="contact" 
      className="bg-[#1e3a5f] dark:bg-[#0f172a] text-white transition-colors duration-500"
    >
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          {/* Company Info */}
          <div 
            className={`lg:col-span-1 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/logo.jpg"
                  alt="Triple M Logo"
                  width={48}
                  height={48}
                  className="rounded-md"
                />
              </div>
              <span className="text-xl font-semibold transition-colors duration-300 group-hover:text-secondary">
                Triple M
              </span>
            </Link>
            <p className="text-white/70 leading-relaxed mb-6">
              Your trusted partner for professional business solutions. We deliver 
              excellence and build lasting partnerships.
            </p>
          </div>

          {/* Quick Links */}
          <div 
            className={`transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-all duration-300 hover:translate-x-1 inline-block relative group"
                  >
                    {/* Arrow indicator on hover */}
                    <span 
                      className="absolute -left-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:-left-3"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li 
                  key={service}
                  className="text-white/70 transition-all duration-300 hover:text-white cursor-default"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div 
            className={`transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              {/* Email */}
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-all duration-300 group"
                >
                  <Mail 
                    className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" 
                    aria-hidden="true"
                  />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              
              {/* Phone */}
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-all duration-300 group"
                >
                  <Phone 
                    className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" 
                    aria-hidden="true"
                  />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              
              {/* Facebook */}
              <li>
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-all duration-300 group"
                >
                  <Facebook 
                    className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" 
                    aria-hidden="true"
                  />
                  <span>{CONTACT_INFO.facebook}</span>
                </a>
              </li>
              
              {/* Address */}
              <li className="flex items-start gap-3 text-white/70 group">
                <MapPin 
                  className="w-5 h-5 flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" 
                  aria-hidden="true"
                />
                <span>{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div 
            className={`flex flex-col md:flex-row justify-between items-center gap-4 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Copyright */}
            <p className="text-white/60 text-sm">
              &copy; {new Date().getFullYear()} Triple M. All rights reserved.
            </p>
            
            {/* Legal Links */}
            <div className="flex items-center gap-6 text-sm">
              <Link 
                href="#" 
                className="text-white/60 hover:text-white transition-colors duration-300 relative group"
              >
                Privacy Policy
                <span 
                  className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"
                  aria-hidden="true"
                />
              </Link>
              <Link 
                href="#" 
                className="text-white/60 hover:text-white transition-colors duration-300 relative group"
              >
                Terms of Service
                <span 
                  className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
