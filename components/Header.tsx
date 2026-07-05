'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Sobre', href: '#about' },
  { label: 'Serviços', href: '#services' },
  { label: 'SindCore', href: '#sindcore' },
  { label: 'Cases', href: '#cases' },
  { label: 'Benefícios', href: '#benefits' },
  { label: 'FAQ', href: '#faq' },
]

function scrollTo(href: string) {
  const target = document.querySelector(href)
  if (target) target.scrollIntoView({ behavior: 'smooth' })
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = document.querySelectorAll('section[id]')
      let current = 'home'
      sections.forEach((section) => {
        const top = (section as HTMLElement).offsetTop - 120
        if (window.scrollY >= top) current = section.id
      })
      setActiveSection(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    scrollTo(href)
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/15 shadow-[0_14px_40px_rgba(49,72,208,0.16)] bg-[linear-gradient(90deg,rgba(49,72,208,0.96),rgba(91,117,239,0.94))] ${
        scrolled ? 'backdrop-blur-md' : 'backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, '#home')}
          className="flex items-center gap-3"
        >
          <span className="sr-only">Liftcode</span>
          <Image
            src="/logoLiftCode.jpg"
            alt="Liftcode"
            width={170}
            height={62}
            priority
            className="h-10 w-auto rounded-md border border-white/20 bg-white/95 p-1 shadow-[0_10px_30px_rgba(0,0,0,0.16)]"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const sectionId = item.href.replace('#', '')
            const isActive = activeSection === sectionId
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className={`text-sm transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#contact"
          onClick={(e) => handleNav(e, '#contact')}
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-brand-violet text-sm font-semibold hover:bg-white/90 transition-colors"
        >
          Agendar Consultoria
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-white/90 hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-white/15 bg-[linear-gradient(180deg,rgba(49,72,208,0.98),rgba(91,117,239,0.96))] backdrop-blur-md"
          >
            <nav className="flex flex-col px-6 py-4 gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className="py-3 text-white/80 hover:text-white transition-colors border-b border-white/10 last:border-0"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="mt-4 px-5 py-3 rounded-lg bg-white text-brand-violet font-semibold text-center"
              >
                Agendar Consultoria
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
