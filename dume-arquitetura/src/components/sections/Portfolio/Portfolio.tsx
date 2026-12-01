import { useRef, useState } from 'react'
import { projects } from '../../../data/projects'
import type { ProjectItem, SelectedLightboxState } from '../../../types/project'
import { trackCtaClick, trackPortfolioPhoto } from '../../../utils/analytics'
import { LightboxModal } from './LightboxModal'
import { PortfolioCard } from './PortfolioCard'

const CATEGORIES = ['Todos', 'Residencial', 'Comercial', 'Interiores'] as const

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>('Todos')
  const [currentSlide, setCurrentSlide] = useState(0)
  const [lightbox, setLightbox] = useState<SelectedLightboxState | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)

  const filteredProjects =
    activeFilter === 'Todos'
      ? projects
      : projects.filter((project) =>
          project.category.toLowerCase().includes(activeFilter.toLowerCase()),
        )

  function selectFilter(category: string) {
    setActiveFilter(category)
    setCurrentSlide(0)
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
  }

  function scrollCarousel(direction: 'prev' | 'next') {
    if (!trackRef.current || filteredProjects.length === 0) {
      return
    }

    const nextIndex =
      direction === 'next'
        ? (currentSlide + 1) % filteredProjects.length
        : currentSlide === 0
          ? filteredProjects.length - 1
          : currentSlide - 1

    setCurrentSlide(nextIndex)

    const cards = trackRef.current.querySelectorAll<HTMLElement>('.showcase-card')
    const targetCard = cards[nextIndex]
    if (targetCard) {
      trackRef.current.scrollTo({
        left: targetCard.offsetLeft - trackRef.current.offsetLeft,
        behavior: 'smooth',
      })
    }
  }

  function openProjectLightbox(project: ProjectItem, photoIndex = 0) {
    trackPortfolioPhoto(project.title)
    setLightbox({ project, photoIndex })
  }

  function closeLightbox() {
    setLightbox(null)
  }

  function navigateLightbox(direction: 'prev' | 'next') {
    setLightbox((prev) => {
      if (!prev) return null
      const total = prev.project.photos.length
      const nextIndex =
        direction === 'next'
          ? (prev.photoIndex + 1) % total
          : prev.photoIndex === 0
            ? total - 1
            : prev.photoIndex - 1

      return {
        ...prev,
        photoIndex: nextIndex,
      }
    })
  }

  return (
    <section className="portfolio-dark-section" id="projetos">
      <div className="editorial-container">
        <div className="portfolio-dark-header reveal">
          <div className="portfolio-dark-title-group">
            <span className="section-index section-index-light">02 / PROJETOS</span>
            <h2>
              Espaços que
              <br />
              falam por si.
            </h2>
          </div>

          <div className="portfolio-dark-controls-group">
            <div
              className="portfolio-filter-pills"
              role="tablist"
              aria-label="Filtrar projetos por categoria"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === category}
                  className={`filter-pill ${activeFilter === category ? 'is-active' : ''}`}
                  onClick={() => selectFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="showcase-nav-bar" aria-label="Navegação de projetos">
              <span className="showcase-counter">
                {String(Math.min(currentSlide + 1, filteredProjects.length)).padStart(2, '0')} /{' '}
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="showcase-circle-btn"
                aria-label="Projeto anterior"
                onClick={() => scrollCarousel('prev')}
              >
                ←
              </button>
              <button
                type="button"
                className="showcase-circle-btn"
                aria-label="Próximo projeto"
                onClick={() => scrollCarousel('next')}
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div
          className="showcase-track"
          ref={trackRef}
          onScroll={(e) => {
            const container = e.currentTarget
            const scrollLeft = container.scrollLeft
            const cardWidth = container.firstElementChild?.clientWidth || 1
            const estimatedIndex = Math.round(scrollLeft / (cardWidth + 28))
            if (
              estimatedIndex >= 0 &&
              estimatedIndex < filteredProjects.length &&
              estimatedIndex !== currentSlide
            ) {
              setCurrentSlide(estimatedIndex)
            }
          }}
        >
          {filteredProjects.map((project, index) => (
            <PortfolioCard
              key={project.title}
              project={project}
              onSelectProject={() => setCurrentSlide(index)}
              onOpenPhoto={(photoIdx) => openProjectLightbox(project, photoIdx)}
            />
          ))}
        </div>

        <div className="portfolio-dark-footbar">
          <span>FORMA, LUZ E MATÉRIA.</span>
          <a
            href="#contato"
            onClick={() => trackCtaClick('Portfolio footbar', 'contact')}
          >
            SOLICITAR APRESENTAÇÃO COMPLETA →
          </a>
        </div>
      </div>

      {lightbox ? (
        <LightboxModal
          lightbox={lightbox}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />
      ) : null}
    </section>
  )
}
