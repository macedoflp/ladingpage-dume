import { useEffect, useState } from 'react'
import { heroPillars, heroScenes } from '../../../data/hero'
import { trackCtaClick } from '../../../utils/analytics'
import { ArrowUpRightIcon } from '../../common/ArrowUpRightIcon'

export function Hero() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const activeScene = heroScenes[activeSceneIndex]

  useEffect(() => {
    if (isPaused) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % heroScenes.length)
    }, 6400)

    return () => window.clearInterval(intervalId)
  }, [isPaused])

  return (
    <section
      className="hero-stage"
      id="inicio"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-backdrop" aria-live="polite">
        {heroScenes.map((scene, index) => (
          <figure
            key={scene.src}
            className={`hero-backdrop-slide ${
              index === activeSceneIndex ? 'is-active' : ''
            }`}
            aria-hidden={index !== activeSceneIndex}
          >
            {scene.mobileSrc ? (
              <picture>
                <source media="(max-width: 760px)" srcSet={scene.mobileSrc} />
                <img
                  src={scene.src}
                  srcSet={`${scene.mobileSrc} 960w, ${scene.src} 1536w`}
                  sizes="100vw"
                  width={1536}
                  height={1024}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  alt={scene.alt}
                />
              </picture>
            ) : (
              <img
                src={scene.src}
                sizes="100vw"
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                alt={scene.alt}
              />
            )}
          </figure>
        ))}
        <div className="hero-backdrop-overlay" />
      </div>

      <div className="hero-content-grid">
        <div className="hero-main-copy reveal">
          <div className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            <span>ARQUITETURA RESIDENCIAL, COMERCIAL & INTERIORES • SÃO LUÍS, MA</span>
          </div>

          <h1>
            Arquitetura que traduz{' '}
            <em>essência em espaço.</em>
          </h1>

          <p className="hero-subtitle">
            Projetos autorais que unem estética atemporal, funcionalidade
            estratégica e sofisticação silenciosa para transformar a forma de
            viver e trabalhar.
          </p>

          <div className="hero-cta-group" aria-label="Ações principais">
            <a
              className="pill-cta pill-cta-primary"
              href="#projetos"
              onClick={() => trackCtaClick('Hero', 'projects')}
            >
              <span>Conheça nossos projetos</span>
              <span className="pill-cta-circle" aria-hidden="true">
                <ArrowUpRightIcon />
              </span>
            </a>

            <a
              className="pill-cta pill-cta-glass"
              href="#contato"
              onClick={() => trackCtaClick('Hero', 'contact')}
            >
              <span>Solicitar um orçamento</span>
            </a>
          </div>
        </div>

        <aside className="hero-side-meta reveal">
          <div className="hero-poetic-note">
            <p>Design que expressa identidade.</p>
            <p>Arquitetura que gera valor e permanência.</p>
          </div>

          <div className="hero-scene-switcher" aria-label="Selecionar ambiente em destaque">
            <div className="hero-scene-info">
              <span>
                {String(activeSceneIndex + 1).padStart(2, '0')} /{' '}
                {String(heroScenes.length).padStart(2, '0')} • {activeScene.category}
              </span>
              <strong>{activeScene.title}</strong>
            </div>

            <div className="hero-scene-dots">
              {heroScenes.map((scene, index) => (
                <button
                  key={scene.title}
                  type="button"
                  className={index === activeSceneIndex ? 'is-active' : ''}
                  aria-label={`Visualizar ambiente ${scene.title}`}
                  aria-current={index === activeSceneIndex}
                  onClick={() => setActiveSceneIndex(index)}
                />
              ))}
            </div>
          </div>
        </aside>
      </div>

      <div className="hero-ribbon" aria-label="Pilares da Dume Arquitetura">
        <div className="hero-ribbon-inner">
          {heroPillars.map((pillar) => (
            <div className="hero-ribbon-item" key={pillar.label}>
              <span className="hero-ribbon-icon">{pillar.icon}</span>
              <span>{pillar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
