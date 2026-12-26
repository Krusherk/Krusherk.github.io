export type Project = {
  slug: string
  name: string
  summary: string
  url: string
  image: string
  /** Pastel tint for the card visual (muted automatically in dark themes). */
  tint: string
}

// To add a project: append an entry here and drop a 16:9 WebP screenshot
// in public/projects/. The home stack and /projects page pick it up as-is.
export const projects: Project[] = [
  {
    slug: 'dune',
    name: 'Dune',
    summary: 'Confidential income cover on BNB Chain — answers, price and payout stay encrypted with Zama FHE.',
    url: 'https://dune-two.vercel.app',
    image: '/projects/dune.webp',
    tint: '#e6e2fb',
  },
  {
    slug: 'lumma',
    name: 'Lumma',
    summary: 'Cross-chain stablecoin settlement on Arc Network.',
    url: 'https://lumma.xyz',
    image: '/projects/lumma.webp',
    tint: '#e7defa',
  },
  {
    slug: 'take',
    name: 'TAKE',
    summary: 'Everyone gets one TAKE and must give it to someone else — nominations on Monad.',
    url: 'https://takemetropolis.vercel.app',
    image: '/projects/take.webp',
    tint: '#d9ecfb',
  },
  {
    slug: 'battleshipz',
    name: 'Battleshipz',
    summary: 'Confidential Battleship on Sepolia — fleets stay encrypted with Zama FHE.',
    url: 'https://battleshipz.vercel.app',
    image: '/projects/battleshipz.webp',
    tint: '#f3e7d3',
  },
]
