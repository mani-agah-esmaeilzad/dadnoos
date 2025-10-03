import "@/app/globals.css"

import type { Metadata, Viewport } from "next"

import { Vazirmatn } from "next/font/google"

import * as texts from '@/app/_text/common.js'

import { cn } from "@/app/_lib/utils"

import RootLayoutClient from "@/app/layoutClient"
import ThemeColorHandler from "@/app/_ui/themeColorHandler"
import PullToRefreshLayout from "@/app/_ui/Pull-to-Refresh"

import { ThemeProvider } from "@/context/ThemeProvider"

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "900"],
})

export const metadata: Metadata = {
  keywords: texts.keywords,
  title: texts.websiteTitle,
  description: texts.websiteDescription,
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Dadnoos",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  minimumScale: 1,
  userScalable: false,
  interactiveWidget: "resizes-content"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="auto">
      <body
        className={cn(
          vazirmatn.variable,
          'tracking-wide leading-relaxed antialiased'
        )}
      >
        <ThemeProvider>
          <ThemeColorHandler />
          <PullToRefreshLayout>
            <RootLayoutClient>
              {children}
            </RootLayoutClient>
          </PullToRefreshLayout>
        </ThemeProvider>
      </body>
    </html>
  )
}
