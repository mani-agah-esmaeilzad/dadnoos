import Image from "next/image"
import Link from "next/link"

import { websiteName } from '@/app/_text/common'

export default function Navbar() {
  return (
    <div className="flex items-center justify-between max-w-7xl h-14 w-full sticky top-0 px-3 bg-white dark:bg-background z-40">
      <Link href="/" className="w-9 aspect-square">
        <Image
          className="size-9 scale-[145%] hover:scale-105 active:scale-105 transition-transform"
          src="/logo.png"
          alt={`${websiteName} logo`}
          width={180}
          height={38}
          priority
        />
      </Link>
      <Link
        href="/c"
        className="rounded-full transition-colors flex items-center justify-center text-white bg-[#9b956d]/75 gap-2 hover:bg-[#9b956d] active:bg-[#9b956d] font-medium text-xs sm:text-sm h-9 px-4 sm:w-auto"
      >
        شروع گفتگو
      </Link>
    </div>
  )
}