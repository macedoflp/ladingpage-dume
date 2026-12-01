import { differentials, processSteps } from '../../../data/process'

export function ProcessAndDifferentials() {
  return (
    <section className="page-section process-section" id="processo">
      <div className="editorial-container">
        <div className="process-header-grid reveal">
          <div>
            <span className="section-index">04 / MÉTODO & DIFERENCIAIS</span>
            <h2 className="editorial-heading">
              Processo atento,
              <br />
              resultado <em>sensível.</em>
            </h2>
          </div>
          <p className="process-lead">
            A experiência da Dume se apoia em escolhas técnicas bem
            fundamentadas, cronograma claro e uma relação próxima com cada
            cliente do estudo inicial à entrega.
          </p>
        </div>

        <div className="process-steps-grid">
          {processSteps.map((step) => (
            <article className="process-step-card reveal" key={step.number}>
              <span className="process-step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="differentials-band reveal" aria-label="Nossos diferenciais">
          {differentials.map((item, idx) => (
            <div className="differential-pill" key={item}>
              <span className="differential-pill-num">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
