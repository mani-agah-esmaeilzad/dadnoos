'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'

import { clearStorage } from '@/app/_lib/storage'

import PhoneInput from '@/app/_ui/auth/mobile-input'
import CodeInput from '@/app/_ui/auth/code-input'

function Auth() {
  const searchParams = useSearchParams()
  const callbackPath = searchParams.get('callbackPath')

  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [mobile, setMobile] = useState<string>('')
  const [isPending, setIsPending] = useState<boolean>(false)

  useEffect(() => {
    clearStorage()
  }, [])

  const requestCode = async () => {
    setIsPending(true)
    await new Promise(res => setTimeout(res, 500))
    setActiveIndex(1)
    setIsPending(false)
  }

  return (
    <div className="flex min-h-screen flex-1 flex-col justify-center py-4 sm:px-6 lg:px-8 dark:bg-[#202020]">
      {activeIndex === 0 && (
        <PhoneInput
          mobile={mobile}
          setMobile={setMobile}
          isPending={isPending}
          setIsPending={setIsPending}
          requestCode={requestCode}
          setActiveIndex={setActiveIndex}
        />
      )}

      {activeIndex === 1 && (
        <CodeInput
          mobile={mobile}
          requestCode={requestCode}
          setActiveIndex={setActiveIndex}
          callbackPath={callbackPath ?? undefined}
        />
      )}
    </div>
  )
}

export default function Page() {
  return (
    <Suspense>
      <Auth />
    </Suspense>
  )
}