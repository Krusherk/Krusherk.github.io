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

// To add a project: append an entry here and drop a 16:9 WebP screenshot
// in public/projects/. The home stack and /projects page pick it up as-is.
export const projects: Project[] = [
  {
    slug: 'lumma',
    name: 'Lumma',
    summary: 'Cross-chain stablecoin settlement on Arc Network.',
    url: 'https://lumma.xyz',
    image: '/projects/lumma.webp',
    tint: '#e7defa',
    mark: 'Lu',
  },
  {
    slug: 'take',
    name: 'TAKE',
    summary: 'Everyone gets one TAKE and must give it to someone else — nominations on Monad.',
    url: 'https://takemetropolis.vercel.app',
    image: '/projects/take.webp',
    tint: '#d9ecfb',
    mark: 'Tk',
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
