import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/app/_lib/utils"

type TermsPopupProps = {
  onAccept: () => void
}

export default function TermsPopup({ onAccept }: TermsPopupProps) {
  const [accepted, setAccepted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [visible, setVisible] = useState(true)
  const [shake, setShake] = useState(false)

  const [ripplePosition, setRipplePosition] = useState<{ x: number; y: number } | null>(null)

  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (accepted) {
      setLoading(true)

      const timer = setTimeout(() => {
        setVisible(false)
        setTimeout(() => {
          onAccept()
        }, 300)
      }, 1000)

      return () => clearTimeout(timer)
    }
  }, [accepted, onAccept])

  const handleBackdropClick = (e: React.MouseEvent) => {
    setRipplePosition({ x: e.clientX, y: e.clientY })

    if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
      setShake(true)
      setTimeout(() => setShake(false), 100)
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-start overflow-hidden"
          onClick={handleBackdropClick}
        >
          <AnimatePresence>
            {ripplePosition && (
              <motion.div
                key={`${ripplePosition.x}-${ripplePosition.y}`}
                initial={{ scale: 0, opacity: 0.40 }}
                animate={{ scale: 10, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute z-10 size-40 rounded-full bg-[#9b956d] pointer-events-none"
                style={{
                  left: ripplePosition.x,
                  top: ripplePosition.y,
                  transform: "translate(-50%, -50%)",
                }}
                onAnimationComplete={() => setRipplePosition(null)}
              />
            )}
          </AnimatePresence>

          <motion.div
            ref={cardRef}
            initial={{ y: 75, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              scale: shake ? 1.02 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
              scale: { duration: 0.1 },
            }}
            className="bg-white dark:bg-neutral-900 border border-neutral-400/25 rounded-3xl max-w-xl w-full p-5 mb-7 mx-2 shadow-2xl/25 z-20"
          >
            <h2 className="text-md font-black mb-3">شرایط استفاده دادنوس</h2>
            <p className="text-[11px]/relaxed mb-4">
              دادنوس یک دستیار هوش مصنوعی است و وکیل یا مشاور رسمی حقوقی نیست. محتوای حقوقی توسط الگوریتم‌های اختصاصی دادنوس تولید می‌شوند و جایگزین مشاوره تخصصی نمی‌باشند. مسئولیت نهایی استفاده و تأیید متون بر عهده کاربر است. با ادامه استفاده، شما تأیید می‌کنید که این شرایط را پذیرفته‌اید.
            </p>

            <div className="flex items-center gap-2 relative">
              <div className="relative">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  checked={accepted}
                  onChange={() => !loading && setAccepted(!accepted)}
                  disabled={loading}
                  className={cn(
                    "size-5 appearance-none rounded-sm rounded-br-md flex items-center justify-center transition-all duration-200 ease-in-out cursor-pointer",
                    loading
                      ? "border-none bg-transparent"
                      : accepted
                        ? "bg-[#9b956d] border-[#9b956d]"
                        : "border border-neutral-400"
                  )}
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {!loading && accepted && <span className="text-white text-sm">✓</span>}
                  {loading && (
                    <motion.div
                      className="size-4 border-2 border-t-black border-r-black dark:border-t-white dark:border-r-white border-b-transparent border-l-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    />
                  )}
                </div>
              </div>

              <label
                htmlFor="acceptTerms"
                className="text-xs select-none font-semibold cursor-pointer mb-0.5"
              >
                من شرایط استفاده را می‌پذیرم
              </label>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}