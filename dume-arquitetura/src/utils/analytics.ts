import { track } from '@vercel/analytics/react'

export function trackCtaClick(location: string, destination: string): void {
  track('CTA Clicked', { location, destination })
}

export function trackContactClick(location: string, channel: string): void {
  track('Contact Clicked', { location, channel })
}

export function trackNavigation(label: string): void {
  track('Navigation Clicked', { label })
}

export function trackPortfolioPhoto(projectTitle: string): void {
  track('Portfolio Photo Opened', { project: projectTitle })
}
