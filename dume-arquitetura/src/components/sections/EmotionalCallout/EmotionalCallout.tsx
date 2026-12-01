import { trackCtaClick } from '../../../utils/analytics'
import { ArrowUpRightIcon } from '../../common/ArrowUpRightIcon'

export function EmotionalCallout() {
  return (
    <section className="emotional-section" aria-label="Chamada emocional">
      <div className="emotional-content reveal">
        <p className="script-line">Cada espaço conta uma história.</p>
        <h2>A nossa missão é projetar a sua.</h2>
        <a
          className="pill-cta pill-cta-light"
          href="#contato"
          onClick={() => trackCtaClick('Emotional callout', 'contact')}
        >
          <span>Começar um projeto</span>
          <span className="pill-cta-circle" aria-hidden="true">
            <ArrowUpRightIcon />
          </span>
        </a>
      </div>
    </section>
  )
}
