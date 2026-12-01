import { ASSETS } from '../constants/assets'
import type { HeroPillar, HeroScene } from '../types/hero'

export const heroPillars: readonly HeroPillar[] = [
  {
    label: 'Projetos Autorais',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 3L3 8l9 5 9-5-9-5z" />
        <path d="M3 16l9 5 9-5" />
        <path d="M3 12l9 5 9-5" />
      </svg>
    ),
  },
  {
    label: 'Curadoria de Materiais',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: 'Escuta Exclusiva',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: 'Estética Atemporal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18" />
        <path d="M3 12h18" />
      </svg>
    ),
  },
  {
    label: 'Atenção aos Detalhes',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5l2.5 2.5 4.5-5" />
      </svg>
    ),
  },
]

export const heroScenes: readonly HeroScene[] = [
  {
    src: ASSETS.heroMain,
    mobileSrc: ASSETS.heroMainMobile,
    alt: 'Ambiente contemporâneo com materiais naturais, madeira quente e iluminação difusa da Dume Arquitetura',
    title: 'Estética & Essência',
    category: 'Arquitetura & Interiores',
  },
  {
    src: '/imgs/projetos/projeto8.jpeg',
    alt: 'Sala multifuncional com marcenaria sob medida e paleta acolhedora',
    title: 'Sala multifuncional',
    category: 'Residencial',
  },
  {
    src: '/imgs/projetos/projeto4.jpeg',
    alt: 'Consultório Sâmia Silva com marcenaria em madeira e iluminação dourada',
    title: 'Consultório Sâmia Silva',
    category: 'Comercial',
  },
  {
    src: '/imgs/projetos/projeto7.jpeg',
    alt: 'Cozinha com marcenaria verde e detalhes em madeira natural',
    title: 'Cozinha Autoral',
    category: 'Interiores',
  },
  {
    src: '/imgs/projetos/projeto6.jpeg',
    alt: 'Área Gourmet com pergolado em madeira e tijolinho',
    title: 'Área Gourmet',
    category: 'Residencial',
  },
]
