import type { ReactNode } from 'react'
import { Geist_Mono } from 'next/font/google'
import { CopyLinkButton } from '@/components/copy-link-button'

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

// Browsers without scroll-driven animations (Firefox) drive the bar from a scroll listener.
const PROGRESS_FALLBACK_SCRIPT = `if(!CSS.supports('animation-timeline: scroll()')){var b=document.querySelector('.scroll-progress');if(b){document.documentElement.dataset.progressFallback='';var f=0;var u=function(){f=0;var max=document.documentElement.scrollHeight-innerHeight;var p=max>0?Math.min(1,Math.max(0,scrollY/max)):0;b.style.transform='scaleX('+p+')'};var r=function(){if(!f)f=requestAnimationFrame(u)};addEventListener('scroll',r,{passive:true});addEventListener('load',u);u()}}`

export default function PostLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="pointer-events-none fixed left-0 top-0 z-10 h-12 w-full bg-page backdrop-blur-xl [-webkit-mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div
        aria-hidden
        className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-20 h-0.5 bg-zinc-300 dark:bg-zinc-600"
      />
      <script dangerouslySetInnerHTML={{ __html: PROGRESS_FALLBACK_SCRIPT }} />

      <main id="main" tabIndex={-1} className={`${geistMono.variable} prose prose-zinc relative mt-0 outline-none pb-0 prose-h4:prose-base dark:prose-invert prose-h1:text-xl prose-h1:font-medium prose-h2:mt-12 prose-h2:scroll-m-20 prose-h2:text-lg prose-h2:font-medium prose-h3:text-base prose-h3:font-medium prose-h4:font-medium prose-h5:text-base prose-h5:font-medium prose-h6:text-base prose-h6:font-medium prose-strong:font-medium prose-pre:rounded-xl prose-pre:bg-surface prose-pre:text-sm prose-pre:font-mono prose-pre:[&_code]:bg-transparent prose-pre:[&_code]:p-0 prose-code:font-mono prose-code:before:content-none prose-code:after:content-none prose-code:rounded-md prose-code:bg-zinc-100 dark:prose-code:bg-zinc-800 prose-code:px-1 prose-code:py-0.5 prose-code:font-normal prose-p:text-pretty prose-headings:text-balance prose-a:underline-offset-4 prose-a:decoration-zinc-300 dark:prose-a:decoration-zinc-700`}>
        <CopyLinkButton />
        {children}
      </main>
    </>
  )
}
