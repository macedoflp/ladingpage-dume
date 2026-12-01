import type { NavLink } from '../types/navigation'

export const navLinks: readonly NavLink[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Escritório', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Atuação', href: '#servicos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Dúvidas', href: '#faq' },
  { label: 'Contato', href: '#contato' },
] as const
