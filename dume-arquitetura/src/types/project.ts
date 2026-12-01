export interface PortfolioPhoto {
  src: string
  alt: string
}

export interface ProjectItem {
  title: string
  category: string
  location: string
  description: string
  cover: string
  coverAlt: string
  photos: PortfolioPhoto[]
}

export interface SelectedLightboxState {
  project: ProjectItem
  photoIndex: number
}
