import { useEffect } from 'react'
import type { SelectedLightboxState } from '../../../types/project'

interface LightboxModalProps {
  lightbox: SelectedLightboxState
  onClose: () => void
  onNavigate: (direction: 'prev' | 'next') => void
}

export function LightboxModal({ lightbox, onClose, onNavigate }: LightboxModalProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight') {
        onNavigate('next')
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev')
      }
    }

    document.documentElement.classList.add('is-lightbox-open')
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.documentElement.classList.remove('is-lightbox-open')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose, onNavigate])

  const { project, photoIndex } = lightbox
  const currentPhoto = project.photos[photoIndex]

  return (
    <div
      className="portfolio-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Galeria do projeto ${project.title}`}
      onClick={onClose}
    >
      <div
        className="portfolio-lightbox-content"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="portfolio-lightbox-topbar">
          <div>
            <span className="lightbox-category">{project.category}</span>
            <strong>{project.title}</strong>
          </div>

          <div className="lightbox-controls">
            {project.photos.length > 1 ? (
              <>
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  aria-label="Foto anterior"
                  onClick={() => onNavigate('prev')}
                >
                  ‹
                </button>
                <span className="lightbox-counter">
                  {photoIndex + 1} / {project.photos.length}
                </span>
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  aria-label="Próxima foto"
                  onClick={() => onNavigate('next')}
                >
                  ›
                </button>
              </>
            ) : null}

            <button
              className="portfolio-lightbox-close"
              type="button"
              aria-label="Fechar visualização expandida"
              onClick={onClose}
              autoFocus
            >
              ×
            </button>
          </div>
        </div>

        <figure className="portfolio-lightbox-figure">
          <img
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            width={1600}
            height={1200}
            decoding="async"
          />
          <figcaption>
            <p>{currentPhoto.alt}</p>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
