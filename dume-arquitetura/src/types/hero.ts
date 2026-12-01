import type { ReactNode } from 'react'

export interface HeroPillar {
  label: string
  icon: ReactNode
}

export interface HeroScene {
  src: string
  mobileSrc?: string
  alt: string
  title: string
  category: string
}
