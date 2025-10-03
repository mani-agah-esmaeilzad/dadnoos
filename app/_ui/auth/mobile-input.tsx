// validation
import { validateIranPhone } from '@/app/_lib/validations/phoneNumber'

import { toEnglishNumber, toPersianNumber } from '@/app/_lib/utils'
import * as texts from '@/app/_text/common'
import Image from 'next/image'
import Link from 'next/link'

type PhoneInputProps = {
  mobile: string
  setMobile: (value: string) => void
  isPending: boolean
  setIsPending: (value: boolean) => void
  requestCode: (mobile: string) => Promise<void>
  setActiveIndex: (index: number) => void
}

export default function PhoneInput({
  mobile,
  setMobile,
  isPending,
  setIsPending,
  requestCode,
  setActiveIndex,
}: PhoneInputProps) {

  function handleMobileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setMobile(toEnglishNumber(e.target.value))
  }

  async function handleFormSubmit() {
    setIsPending(true)
    const englishMobile = toEnglishNumber(mobile).slice(-11)
    await requestCode(englishMobile)
    setIsPending(false)
  }

  return (
    <>
      <div className="w-full mx-auto sm:max-w-md -mt-10">
        <Link href="/" className="flex justify-center items-center mb-2">
          <Image
            className="size-24 hover:scale-105 active:scale-105 transition-transform"
            src="/logo.png"
            alt={`${texts.websiteName} logo`}
            width={180}
            height={38}
            priority
          />
        </Link>
        <h2 className="text-center text-2xl tracking-tight font-black">
          {texts.loginText}
        </h2>
      </div>

      <div className="mt-2 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="px-6 py-12 rounded-md sm:px-12">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="mobile" className="block text-xs md:text-sm mr-4">
                {texts.enterYourPhoneNumberText}
              </label>
              <div className="mt-3">
                <input
                  id="mobile"
                  name="mobile"
                  value={toPersianNumber(mobile)}
                  onChange={handleMobileChange}
                  type="tel"
                  dir="ltr"
                  autoComplete="mobile"
                  placeholder={toPersianNumber('0912 *** 2020')}
                  className="block w-full rounded-full px-5 py-2 bg-transparent placeholder:text-neutral-400/50 placeholder:text-md border border-neutral-400/50 focus:outline-none focus:border-[#9b956d]/50 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <button
                className="w-full h-10 bg-[#9b956d] text-white py-1.5 rounded-full hover:bg-[#9b956d]/75 active:bg-[#9b956d]/75 disabled:opacity-50 transition-opacity"
                type="submit"
                onClick={handleFormSubmit}
                disabled={isPending || !validateIranPhone(mobile)}
              >
                {isPending
                  ? <div className="size-5 border-2 border-t-transparent border-white rounded-full mx-auto animate-spin" />
                  : texts.sendVerificationCodeText
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}