import { useEffect, useState } from 'react'
import { ASSETS } from '../../constants/assets'
import { navLinks } from '../../data/navigation'
import { trackCtaClick, trackNavigation } from '../../utils/analytics'
import { ArrowUpRightIcon } from '../common/ArrowUpRightIcon'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 48)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  useEffect(() => {
    document.documentElement.classList.toggle('is-nav-open', isMenuOpen)
    return () => document.documentElement.classList.remove('is-nav-open')
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  const useLightBrand = !isScrolled && !isMenuOpen

  return (
    <>
      <header
        className={`site-header ${isScrolled ? 'is-scrolled' : ''} ${
          isMenuOpen ? 'is-menu-open' : ''
        }`}
        aria-label="Cabeçalho principal"
      >
      <div className="site-header-inner">
        <a
          className="brand logo-link"
          href="#inicio"
          aria-label="Dume Arquitetura"
          onClick={closeMenu}
        >
          <img
            className="brand-icon brand-icon-header"
            src={useLightBrand ? ASSETS.footerIcon : ASSETS.headerIcon}
            width={1050}
            height={1094}
            alt=""
            aria-hidden="true"
          />
          <div className="brand-wordmark">
            <img
              className="logo-image logo-image-header"
              src={useLightBrand ? ASSETS.footerLogo : ASSETS.logo}
              width={1065}
              height={634}
              alt="Dume Arquitetura"
            />
            <span className="brand-sublabel">ARQUITETURA & INTERIORES</span>
          </div>
        </a>

        <nav
          className={`main-nav ${isMenuOpen ? 'is-open' : ''}`}
          id="main-navigation"
          aria-label="Navegação principal"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                trackNavigation(link.label)
                closeMenu()
              }}
            >
              {link.label}
            </a>
          ))}

          <a
            className="mobile-nav-cta"
            href="#contato"
            onClick={() => {
              trackCtaClick('Mobile navigation', 'contact')
              closeMenu()
            }}
          >
            <span>Solicitar orçamento</span>
            <ArrowUpRightIcon />
          </a>
        </nav>

        <a
          className="header-cta"
          href="#contato"
          onClick={() => {
            trackCtaClick('Header', 'contact')
            closeMenu()
          }}
        >
          <span>Solicitar orçamento</span>
          <span className="header-cta-arrow" aria-hidden="true">
            <ArrowUpRightIcon />
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-controls="main-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>

    <button
      className={`menu-backdrop ${isMenuOpen ? 'is-open' : ''}`}
      type="button"
      aria-label="Fechar menu"
      tabIndex={isMenuOpen ? 0 : -1}
      onClick={closeMenu}
    />
  </>
  )
}
