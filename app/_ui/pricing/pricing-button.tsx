import { Sparkles } from "lucide-react"
import Link from "next/link"

export default function PricingButton() {
  return (
    <Link
      href="/pricing"
      className="flex text-xs font-medium items-center gap-x-1.5 px-3 py-2.5 text-center bg-indigo-700/10 dark:bg-indigo-700/20 text-indigo-700 dark:text-indigo-500 hover:scale-105 active:scale-105 transition-transform backdrop-blur-sm rounded-full"
    >
      خرید اشتراک
      <Sparkles className="size-3 mb-px" />
    </Link>
  )
}