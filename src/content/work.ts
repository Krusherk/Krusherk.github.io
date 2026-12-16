export type WorkItem = {
  slug: string
  company: string
  role: string
  start: string
  end: string
  url: string
  logo?: string
  image: string
  highlights: string[]
}

// Jake will send work history later. Empty = the Work Experience
// section stays hidden (see WorkHistory). Add entries here to bring it back.
export const workHistory: WorkItem[] = []
