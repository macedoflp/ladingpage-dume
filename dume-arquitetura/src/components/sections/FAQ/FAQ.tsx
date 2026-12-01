import { useState } from 'react'
import { faqs } from '../../../data/faqs'
import { trackCtaClick } from '../../../utils/analytics'
import { ArrowUpRightIcon } from '../../common/ArrowUpRightIcon'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  function toggleFaq(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section className="page-section faq-section" id="faq">
      <div className="editorial-container faq-layout">
        <div className="faq-intro-col reveal">
          <span className="section-index">05 / DÚVIDAS FREQUENTES</span>
          <h2 className="editorial-heading">
            Perguntas comuns sobre nossos projetos.
          </h2>
          <p>
            Tire suas dúvidas sobre o funcionamento do escritório, etapas de
            desenvolvimento, prazos e regiões atendidas.
          </p>
          <a
            href="#contato"
            className="inline-arrow-link"
            onClick={() => trackCtaClick('FAQ', 'contact')}
          >
            <span>Tem outra dúvida? Fale conosco</span>
            <ArrowUpRightIcon />
          </a>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <details
                className="faq-item reveal"
                key={faq.question}
                open={isOpen}
              >
                <summary
                  className="faq-summary"
                  onClick={(e) => {
                    e.preventDefault()
                    toggleFaq(index)
                  }}
                >
                  <span className="faq-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="faq-question">{faq.question}</h3>
                  <span className="faq-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </summary>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </details>
            )
          })}
        </div>
      </div>
    </section>
  )
}
