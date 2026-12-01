import type { ProjectItem } from '../../../types/project'
import { ArrowUpRightIcon } from '../../common/ArrowUpRightIcon'

interface PortfolioCardProps {
  project: ProjectItem
  onSelectProject: () => void
  onOpenPhoto: (photoIndex: number) => void
}

export function PortfolioCard({
  project,
  onSelectProject,
  onOpenPhoto,
}: PortfolioCardProps) {
  return (
    <article
      className="showcase-card is-visible"
      onClick={onSelectProject}
    >
      <div className="showcase-media-frame">
        <button
          type="button"
          className="showcase-main-image-btn"
          aria-label={`Abrir galeria completa do projeto ${project.title}`}
          onClick={() => onOpenPhoto(0)}
        >
          <img
            src={project.cover}
            width={1280}
            height={960}
            loading="lazy"
            decoding="async"
            alt={project.coverAlt}
          />
        </button>

        <span className="showcase-photo-count">
          {project.photos.length} {project.photos.length === 1 ? 'foto' : 'fotos'}
        </span>

        {/* Hofstaetter-inspired floating glass bar inside image */}
        <div className="showcase-glass-bar">
          <div className="showcase-glass-meta">
            <span>
              {project.category.toUpperCase()} • {project.location}
            </span>
            <h3>{project.title}</h3>
          </div>

          <button
            type="button"
            className="showcase-expand-circle"
            aria-label={`Ver projeto ${project.title}`}
            onClick={() => onOpenPhoto(0)}
          >
            <ArrowUpRightIcon />
          </button>
        </div>
      </div>

      <div className="showcase-card-footer">
        <p>{project.description}</p>

        <div
          className="showcase-thumbs"
          aria-label={`Miniaturas do projeto ${project.title}`}
        >
          {project.photos.map((photo, photoIdx) => (
            <button
              key={photo.src}
              type="button"
              className="showcase-thumb-btn"
              aria-label={`Ver foto ${photoIdx + 1} de ${project.title}`}
              onClick={(e) => {
                e.stopPropagation()
                onOpenPhoto(photoIdx)
              }}
            >
              <img
                src={photo.src}
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                alt={photo.alt}
              />
            </button>
          ))}
        </div>
      </div>
    </article>
  )
}
