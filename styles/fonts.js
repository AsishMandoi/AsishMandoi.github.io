import { Work_Sans, Fira_Code, EB_Garamond, Tourney, Martian_Mono, Bitcount_Grid_Double, JetBrains_Mono, Courier_Prime, Cutive } from 'next/font/google'

// Configure optimized fonts
const nextSans = Work_Sans({
  subsets: ['latin'],
  variable: '--next-sans',
})

const nextMono = Fira_Code({
  subsets: ['latin'],
  variable: '--next-mono',
})

const nextSerif = EB_Garamond({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--next-serif',
})

const nextWild = Bitcount_Grid_Double({
  subsets: ['latin'],
  variable: '--next-wild',
  adjustFontFallback: false,
})

// const nextWild = Tourney({
//   subsets: ['latin'],
//   variable: '--next-wild',
// })

export { nextSans, nextMono, nextSerif, nextWild };
