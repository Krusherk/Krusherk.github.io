export const THEME_STORAGE_KEY = 'theme'
export const LAYOUT_STORAGE_KEY = 'layout'
export const PLAIN_STORAGE_KEY = 'plain'
export const SOUND_STORAGE_KEY = 'sound'
export const THEME_COLOR_LIGHT = '#ffffff'
export const THEME_COLOR_DARK = '#0a0a0a'
export const THEME_COLOR_BLUEPRINT = '#0d3b8c'

export type ThemeName = 'light' | 'blueprint' | 'dark'

// Inline pre-paint script: applies saved theme / layout / plain-text
// preferences before first paint so there is no flash of the wrong mode.
// Dark is the default for first visits; a saved preference wins.
export const THEME_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='blueprint'&&t!=='dark'){t='dark'}d.dataset.theme=t;d.classList.toggle('dark',t==='dark');d.classList.toggle('blueprint',t==='blueprint');d.style.colorScheme=t==='light'?'light':'dark';var c=t==='dark'?'${THEME_COLOR_DARK}':t==='blueprint'?'${THEME_COLOR_BLUEPRINT}':'${THEME_COLOR_LIGHT}';document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=c});if(localStorage.getItem('${LAYOUT_STORAGE_KEY}')==='classic')d.dataset.layout='classic';if(localStorage.getItem('${PLAIN_STORAGE_KEY}')==='1')d.dataset.plain='1'}catch(e){}})()`
