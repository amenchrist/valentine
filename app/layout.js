'use client'

import { CssBaseline } from '@mui/material'
import './globals.css'

import { Playfair_Display } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-playfair',
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={playfair.variable}>
      <body>
        <CssBaseline />
        {children}
      </body>
    </html>
  )
}