'use client'

import { useState, ReactNode, useEffect } from "react"

import SplashScreen from "@/app/_ui/splashScreen"
import TermsPopup from "@/app/_ui/termsPopup"

type RootLayoutProps = {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  const [showSplash, setShowSplash] = useState<boolean>(true)
  const [showTerms, setShowTerms] = useState<boolean>(false)


  useEffect(() => {
    const accepted = localStorage.getItem('termsAccepted')
    if (!accepted) {
      setShowTerms(true)
    }
  }, [])

  const handleAcceptTerms = () => {
    localStorage.setItem('termsAccepted', 'true')
    setShowTerms(false)
  }

  return showSplash ? (
    <SplashScreen onFinish={() => setShowSplash(false)} />
  ) : (
    <>
      {showTerms && <TermsPopup onAccept={handleAcceptTerms} />}
      {children}
    </>
  )
}
