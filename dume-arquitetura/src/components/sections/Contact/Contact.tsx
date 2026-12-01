import { trackContactClick } from '../../../utils/analytics'
import { ArrowUpRightIcon } from '../../common/ArrowUpRightIcon'

const WHATSAPP_MESSAGE =
  'Ol%C3%A1%2C%20Dume%20Arquitetura.%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20um%20projeto.'
const WHATSAPP_HREF = `https://wa.me/5598987151513?text=${WHATSAPP_MESSAGE}`
const SECONDARY_WHATSAPP_HREF = `https://wa.me/5598981404014?text=${WHATSAPP_MESSAGE}`

export function Contact() {
  return (
    <section className="page-section contact-section" id="contato">
      <div className="editorial-container contact-grid">
        <div className="contact-copy reveal">
          <span className="section-index">06 / CONTATO & ORÇAMENTO</span>
          <h2 className="editorial-heading">
            Vamos conversar sobre o seu <em>próximo espaço?</em>
          </h2>
          <p className="contact-lead">
            Uma conversa direta com as arquitetas para entender seu espaço, sua
            rotina e o tipo de projeto que você deseja iniciar.
          </p>

          <div className="contact-details" aria-label="Informações de contato">
            <div className="contact-detail-row">
              <span>WhatsApp Direto</span>
              <div className="contact-phones">
                <a
                  className="contact-phone-link"
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackContactClick('Contact details', 'whatsapp-primary')}
                >
                  (98) 98715-1513 <small>• Arq. Amanda / Thalia</small>
                </a>
                <a
                  className="contact-phone-link"
                  href={SECONDARY_WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackContactClick('Contact details', 'whatsapp-secondary')}
                >
                  (98) 98140-4014 <small>• Atendimento Dume</small>
                </a>
              </div>
            </div>

            <div className="contact-detail-row">
              <span>E-mail</span>
              <a
                href="mailto:dumearquitetura03@gmail.com"
                onClick={() => trackContactClick('Contact details', 'email')}
              >
                dumearquitetura03@gmail.com
              </a>
            </div>

            <div className="contact-detail-row">
              <span>Localização</span>
              <p>São Luís – MA • Projetos presenciais e remotos em todo o Brasil</p>
            </div>

            <div className="contact-detail-row">
              <span>Escopo de Atuação</span>
              <p>Projetos residenciais, comerciais, interiores, consultoria e obras</p>
            </div>
          </div>
        </div>

        <aside
          className="contact-whatsapp-panel reveal"
          aria-label="Solicitar orçamento pelo WhatsApp"
        >
          <div>
            <span className="panel-eyebrow">ATENDIMENTO PERSONALIZADO</span>
            <h3>Conte sua ideia e receba a proposta da Dume.</h3>
            <p className="whatsapp-panel-text">
              O atendimento começa em uma conversa objetiva, com espaço para
              compartilhar referências, metragem aproximada, localização e o
              momento atual do seu imóvel ou negócio.
            </p>
          </div>

          <ul className="contact-benefits" aria-label="Etapas iniciais do atendimento">
            <li>
              <span>01</span>
              Contato inicial direto pelo WhatsApp
            </li>
            <li>
              <span>02</span>
              Análise do perfil e direcionamento ideal
            </li>
            <li>
              <span>03</span>
              Apresentação de escopo e proposta detalhada
            </li>
          </ul>

          <div className="contact-panel-actions">
            <a
              className="whatsapp-cta-btn"
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackContactClick('Contact panel', 'whatsapp-primary')}
            >
              <span>Solicitar orçamento no WhatsApp</span>
              <span className="whatsapp-cta-circle" aria-hidden="true">
                <ArrowUpRightIcon />
              </span>
            </a>

            <p className="whatsapp-note">
              Atendimento pelos números (98) 98715-1513 e (98) 98140-4014
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
