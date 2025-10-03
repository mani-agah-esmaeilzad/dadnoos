import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Image from "next/image"

import Image1 from '@/public/int-sec-1.svg'
import Image2 from '@/public/int-sec-2.svg'
import Image3 from '@/public/int-sec-3.svg'
import Image4 from '@/public/logo.png'

import { Button } from "@/app/_ui/components/button"
import { cn } from "@/app/_lib/utils"
import Link from "next/link"

export default function Introduction({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [direction, setDirection] = useState<"next" | "prev" | null>(null)
  const [currentPage, setCurrentPage] = useState(0)

  const pages = [
    {
      title: "به اپلیکیشن دادنوس خوش آمدید",
      description:
        "هوش مصنوعی دادنوس به عنوان دستیار وکلا، مشاورین حقوقی و مدیران کسب و کار به شما کمک می کند در زمان خود صرفه جویی کنید و دقت انجام کار را افزایش دهید.",
      image: Image1,
    },
    {
      title: "پرسش، پیش‌نویس، تحلیل",
      description:
        "برای پرسش های حقوقی خود پاسخ های معتبر با ذکر منبع دریافت کنید، پیشنویس اسناد حقوقی تهیه کنید و اسناد حقوقی موجود را با کمک هوش مصنوعی دادنوس تحلیل کنید.",
      image: Image2,
    },
    {
      title: "مسئولیت استفاده",
      description:
        "دادنوس یک دستیار هوشمند حقوقی است و نمی تواند جایگزین رسمی وکیل و مشاور حقوقی باشد. مسئولیت نهایی استفاده از خروجی ها به عهده کاربر می باشد.",
      image: Image3,
    },
    {
      title: "ایجاد حساب کاربری",
      description:
        "برای استفاده کامل از امکانات دادنوس، حساب کاربری خود را به سادگی ایجاد کرده و با کد یکبار مصرف وارد شوید.",
      action: (
        <Link
          href="/auth"
          onClick={onClose}
          className="px-5 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black hover:bg-black/75 active:bg-black/75 dark:hover:bg-white/75 dark:active:bg-white/75 font-medium"
        >
          ورود به دادنوس
        </Link>
      ),
      logo: Image4,
    },
  ]

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      setDirection("next")
      setCurrentPage(currentPage + 1)
    }
  }

  const handlePrev = () => {
    if (currentPage > 0) {
      setDirection("prev")
      setCurrentPage(currentPage - 1)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{
            y: "100%",
            transition: {
              delay: 0.25,
              duration: 0.4,
              ease: "easeOut",
            },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-0 z-50 bg-white dark:bg-neutral-900 flex flex-col"
        >
          <div className="flex-1 max-w-md mx-auto flex items-center justify-center overflow-hidden">
            <motion.div
              key={currentPage}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(e, info) => {
                if (info.offset.x < -50) handleNext()
                else if (info.offset.x > 50) handlePrev()
              }}
              initial={{
                opacity: 0,
                x: direction === "next" ? 50 : direction === "prev" ? -50 : 0,
              }}
              animate={{ opacity: 1, x: 0 }}
              exit={{
                opacity: 0,
                x: direction === "next" ? -50 : direction === "prev" ? 50 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="flex flex-col h-full text-center px-6 cursor-grab active:cursor-grabbing"
            >
              {pages[currentPage]?.image &&
                <div className="relative mb-8 size-full">
                  <Image
                    width={1000}
                    height={500}
                    className="object-contain size-full z-0"
                    alt={pages[currentPage].title}
                    src={pages[currentPage].image}
                  />
                  <div className="absolute bottom-0 size-full z-10" />
                </div>
              }
              <div className={cn(
                currentPage === 3 ? "my-auto" : "mt-auto"
              )}
              >
                {pages[currentPage].logo &&
                  <div className="relative size-32 mx-auto">
                    <Image
                      width={1000}
                      height={500}
                      className="object-contain size-full"
                      alt={pages[currentPage].title}
                      src={pages[currentPage].logo}
                    />
                    {/* <div className="mb-40">
                      <b className="text-3xl">دادنوس</b>
                      <p className="text-lg">دستیار حقوقی هوشمند</p>
                    </div> */}
                    <div className="absolute bottom-0 size-full z-10" />
                  </div>
                }
                <h2 className="text-xl font-bold mb-4">{pages[currentPage].title}</h2>
                <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {pages[currentPage].description}
                </p>
                <div className="mt-10">
                  {pages[currentPage]?.action && pages[currentPage].action}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex w-full max-w-md mx-auto justify-between items-center p-4 mb-8">
            <Button
              variant="ghost"
              onClick={handleNext}
              disabled={currentPage === pages.length - 1}
              className="disabled:opacity-0 rounded-full aspect-square"
            >
              <ArrowRight className="size-6" />
            </Button>

            <div className="flex gap-2" dir="ltr">
              {pages.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${index === currentPage
                    ? "bg-black dark:bg-white"
                    : "bg-neutral-300 dark:bg-neutral-700"
                    }`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              onClick={handlePrev}
              disabled={currentPage === 0}
              className="disabled:opacity-0 rounded-full aspect-square"
            >
              <ArrowLeft className="size-6" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}