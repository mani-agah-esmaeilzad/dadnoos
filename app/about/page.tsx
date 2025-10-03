'use client'

import FeaturesSection from "@/app/_ui/about/FeaturesSection"

import Navbar from "@/app/_ui/navbar"
import Footer from "@/app/_ui/footer"

import { useEffect } from "react"

export default function About() {

  useEffect(() => {
    if (window.location.hash === "#about-footer") {
      const footer = document.getElementById("about-footer")
      footer?.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  return (
    <>
      <div className="min-h-screen items-center justify-items-center" dir="auto">
        {/* page header */}
        <Navbar />

        <div className="font-sans p-4 sm:p-20 pb-10">
          <main className="flex flex-col gap-[32px] row-start-2 items-center">
            <FeaturesSection />
          </main>
        </div>

      </div>
      <Footer />
    </>
  )
}