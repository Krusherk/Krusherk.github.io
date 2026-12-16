export const site = {
  name: 'crack',
  role: 'Software Engineer',
  url: 'https://imcrack.me',
  description:
    'Software engineer working mostly on the backend, with React, Rust, Python and some frontend. Open to remote roles and freelance work.',
  // Two short paragraphs. The word "backend" in the first is rendered as an
  // interactive reveal by the Intro component.
  intro: [
    'I build software mostly on the backend, with React, Rust and Python, and some frontend when the interface needs care.',
    'I like systems that are simple to reason about, and products that feel finished rather than almost done. I’m open to remote roles and freelance work.',
  ],
  email: 'qowiyy@lumma.xyz',
  twitterHandle: '@0xqowiyy',
  // Swap this for a photo path (e.g. '/avatar.webp') when Jake sends one.
  // Until then the header is text-only, no placeholder tile.
  avatar: null as string | null,
  links: [
    { label: 'X', href: 'https://x.com/0xqowiyy', detail: '@0xqowiyy — builds in public' },
    { label: 'GitHub', href: 'https://github.com/Krusherk', detail: '@Krusherk — code and experiments' },
  ],
} as const
