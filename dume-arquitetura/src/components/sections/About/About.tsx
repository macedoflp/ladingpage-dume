import { ASSETS } from '../../../constants/assets'

export function About() {
  return (
    <section className="about-editorial-section" id="sobre">
      <a
        href="#sobre"
        className="section-notch"
        aria-label="Rolar para seção Sobre a Dume"
      >
        <span aria-hidden="true">⌄</span>
      </a>

      <div className="editorial-container">
        {/* Top Row: Hofstaetter 01 index + Decoris asymmetrical text & dual vertical cards */}
        <div className="about-top-row">
          <div className="about-narrative reveal">
            <div className="editorial-index-bar">
              <span className="section-index">01 / O ESCRITÓRIO</span>
              <span className="decoris-dots" aria-hidden="true">
                <i />
                <i />
                <i />
                <b />
              </span>
            </div>

            <h2 className="editorial-serif-title">SOBRE A DUME</h2>
            <p className="editorial-subtitle">
              O essencial ganha forma quando estética e técnica caminham em equilíbrio.
            </p>

            <div className="about-paragraphs">
              <p>
                <strong>Na Dume Arquitetura,</strong> cada projeto nasce de uma
                imersão profunda no estilo de vida, na rotina e nas expectativas
                de nossos clientes. Liderado pelas arquitetas e urbanistas{' '}
                <strong>Amanda Duarte</strong> e <strong>Thalia Melônio</strong>,
                nosso escritório em São Luís (MA) desenvolve propostas
                residenciais e comerciais para todo o Brasil.
              </p>
              <p>
                Não projetamos apenas ambientes. Criamos experiências
                arquitetônicas que acolhem a memória afetiva, organizam os fluxos
                do dia a dia e elevam a forma de viver e receber.
              </p>
              <p>
                Nossa assinatura combina linhas contemporâneas, marcenaria
                inteligente e materiais naturais, sempre com precisão técnica e
                atenção absoluta aos detalhes.
              </p>
            </div>

            <div className="founders-signature-row" aria-label="Arquitetas sócias">
              <article className="founder-badge">
                <span>Arquiteta e Urbanista • Sócia</span>
                <h3>Amanda Duarte</h3>
              </article>
              <article className="founder-badge">
                <span>Arquiteta e Urbanista • Sócia</span>
                <h3>Thalia Melônio</h3>
              </article>
            </div>
          </div>

          <div className="about-dual-gallery reveal">
            <figure className="about-tall-card about-tall-card-founders">
              <picture>
                <source
                  media="(max-width: 760px)"
                  srcSet={ASSETS.foundersMobile}
                />
                <img
                  src={ASSETS.founders}
                  srcSet={`${ASSETS.foundersMobile} 900w, ${ASSETS.founders} 1500w`}
                  sizes="(max-width: 760px) calc(100vw - 36px), 380px"
                  width={1500}
                  height={1002}
                  loading="lazy"
                  decoding="async"
                  alt="Amanda Duarte e Thalia Melônio, arquitetas e urbanistas da Dume Arquitetura"
                />
              </picture>
              <figcaption>
                <span>Direção Criativa & Técnica</span>
                <strong>Amanda Duarte & Thalia Melônio</strong>
              </figcaption>
            </figure>

            <figure className="about-tall-card about-tall-card-detail">
              <img
                src="/imgs/projetos/projeto4.jpeg"
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
                alt="Detalhe de iluminação e marcenaria em madeira natural projetado pela Dume"
              />
              <figcaption>
                <span>Curadoria Material</span>
                <strong>Luz, madeira e proporção</strong>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
