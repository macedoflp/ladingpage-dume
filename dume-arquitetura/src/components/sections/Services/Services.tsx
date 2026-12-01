import { useState } from 'react'
import { services } from '../../../data/services'
import { trackCtaClick } from '../../../utils/analytics'

export function Services() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(1)

  return (
    <section className="services-strip-section" id="servicos">
      <div className="editorial-container">
        <div className="services-centered-header reveal">
          <span className="section-index">03 / NOSSA ATUAÇÃO</span>
          <h2>
            Um escritório, do primeiro
            <br />
            traço <strong>à última peça.</strong>
          </h2>
          <p>
            Um escritório completo, com expertise técnica, estrutura e olhar
            sensível para transformar diferentes conceitos em projetos únicos.
          </p>
        </div>
      </div>

      {/* Image 5 Inspired Full-Bleed Staggered Architectural Strip */}
      <div className="services-interactive-strip" role="list">
        {services.map((service, index) => {
          const isActive = activeServiceIndex === index
          return (
            <article
              key={service.title}
              role="listitem"
              className={`service-strip-card ${isActive ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveServiceIndex(index)}
              onFocus={() => setActiveServiceIndex(index)}
              onClick={() => setActiveServiceIndex(index)}
            >
              <img
                src={service.image}
                alt={service.imageAlt}
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
              />
              <div className="service-strip-overlay" />

              <div className="service-strip-top">
                <span className="service-strip-num">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="service-strip-tag">{service.tag}</span>
              </div>

              <div className="service-strip-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a
                  href="#contato"
                  className="service-strip-link"
                  onClick={(e) => {
                    e.stopPropagation()
                    trackCtaClick(`Service: ${service.title}`, 'contact')
                  }}
                >
                  <span>SOLICITAR PROPOSTA</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
