export type Project = {
  slug: string
  name: string
  summary: string
  url: string
  image: string
  /** Pastel tint for the card visual (muted automatically in dark themes). */
  tint: string
  /** Short mark shown in the tile above the screenshot. */
  mark: string
}

// Interim list — Jake will send his final project list later.
// To add a project: append an entry here and drop a 16:9 WebP screenshot
// in public/projects/. The home stack and /projects page pick it up as-is.
export const projects: Project[] = [
  {
    slug: 'exitline',
    name: 'ExitLine',
    summary: 'What a trending token is really worth on the way out, before you buy.',
    url: 'https://exitline-six.vercel.app',
    image: '/projects/exitline.webp',
    tint: '#e4f5cf',
    mark: 'Ex',
  },
  {
    slug: 'battleshipz',
    name: 'Battleshipz',
    summary: 'Confidential Battleship on Sepolia — fleets stay encrypted with Zama FHE.',
    url: 'https://battleshipz.vercel.app',
    image: '/projects/battleshipz.webp',
    tint: '#f3e7d3',
    mark: 'Bs',
  },
  {
    slug: 'adunni',
    name: 'Adunni',
    summary: 'A Nigerian restaurant site in React and Vite — menu, story, visit details.',
    url: 'https://adunni-seven.vercel.app',
    image: '/projects/adunni.webp',
    tint: '#fbe8c8',
    mark: 'Ad',
  },
]
