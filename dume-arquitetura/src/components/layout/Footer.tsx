import { ASSETS } from '../../constants/assets'
import { navLinks } from '../../data/navigation'
import { trackContactClick } from '../../utils/analytics'
import { ArrowUpRightIcon } from '../common/ArrowUpRightIcon'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="editorial-container site-footer-grid">
        <div className="footer-brand-col">
          <a className="footer-brand logo-link" href="#inicio">
            <img
              className="brand-icon brand-icon-footer"
              src={ASSETS.footerIcon}
              width={1920}
              height={1080}
              alt=""
              aria-hidden="true"
            />
            <img
              className="logo-image logo-image-footer"
              src={ASSETS.footerLogo}
              width={1065}
              height={634}
              alt="Dume Arquitetura"
            />
          </a>
          <p>
            Arquitetura residencial, comercial e interiores com identidade,
            funcionalidade e significado. São Luís – MA para todo o Brasil.
          </p>
        </div>

        <div className="footer-links-col">
          <span className="footer-col-title">Navegação</span>
          <nav aria-label="Links rápidos do rodapé">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-links-col">
          <span className="footer-col-title">Conecte-se</span>
          <div className="social-links" aria-label="Redes sociais">
            <a
              href="https://www.instagram.com/dume.arquitetura/"
              target="_blank"
              rel="noreferrer"
              onClick={() => trackContactClick('Footer', 'instagram')}
            >
              <span>Instagram @dume.arquitetura</span>
              <ArrowUpRightIcon />
            </a>
            <a
              href="mailto:dumearquitetura03@gmail.com"
              onClick={() => trackContactClick('Footer', 'email')}
            >
              <span>dumearquitetura03@gmail.com</span>
            </a>
          </div>
        </div>

        <div className="credits">
          <p>© 2026 Dume Arquitetura • Amanda Duarte & Thalia Melônio.</p>
          <p>Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
