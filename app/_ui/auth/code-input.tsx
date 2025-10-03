import { useEffect, useState, useRef, useCallback, ChangeEvent, KeyboardEvent } from 'react'
import { useRouter } from 'next/navigation'

import { apiService } from '@/app/_lib/services/api'
import * as texts from '@/app/_text/common'
import { cn, toPersianNumber, toEnglishNumber } from "@/app/_lib/utils"
import { useUserStore } from '@/app/_lib/hooks/store'

type InputVerificationCodeProps = {
  mobile: string
  requestCode: () => Promise<void>
  setActiveIndex: (index: number) => void
  callbackPath?: string
}

export default function InputVerificationCode({
  mobile,
  requestCode,
  setActiveIndex,
  callbackPath,
}: InputVerificationCodeProps) {
  const COUNTER_INITIAL_VALUE = 90

  const [successSubmit, setSuccessSubmit] = useState<boolean>(false)
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(''))
  const [counter, setCounter] = useState<number>(COUNTER_INITIAL_VALUE)
  const [hasError, setHasError] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const { updateUser } = useUserStore();
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const router = useRouter()

  const startTimer = useCallback(() => {
    if (!intervalRef.current) {
      const intervalId = setInterval(() => {
        setCounter((prevCounter) => {
          if (prevCounter <= 1 && intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
            return 0
          }
          return prevCounter - 1
        })
      }, 1000)
      intervalRef.current = intervalId
    }
  }, [])

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  useEffect(() => {
    startTimer()
    return () => stopTimer()
  }, [startTimer, stopTimer])

  const resetTimer = () => {
    stopTimer()
    setOtp(new Array(6).fill(''))
    setCounter(COUNTER_INITIAL_VALUE)
    startTimer()
  }

  const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const englishValue = toEnglishNumber(e.target.value)
    const newOtp = [...otp]

    if (englishValue !== '' && isNaN(Number(englishValue))) return

    newOtp[index] = englishValue

    if (englishValue && index < otp.length - 1) {
      (document.getElementById(`otp-input-${index + 1}`) as HTMLInputElement | null)?.focus()
    }

    setOtp(newOtp)

    if (newOtp.every((d) => d)) {
      if (!isSubmitting) onSubmit(newOtp.join(''))
    } else {
      setHasError(false)
      setSuccessSubmit(false)
    }
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      (document.getElementById(`otp-input-${index - 1}`) as HTMLInputElement | null)?.focus()
    }
  }

  const onSubmit = async (code: string) => {
    setIsSubmitting(true)
    try {
      await apiService.authenticateTestUser(mobile, code)
      const userInfo = await apiService.getCurrentUser()
      updateUser({ id: userInfo.id, name: userInfo.username })

      setSuccessSubmit(true)
      setHasError(false)

      setTimeout(() => {
        router.push(callbackPath ?? '/c')
      }, 500)

    } catch (err: any) {
      setSuccessSubmit(false)
      setHasError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const onClickResendCode = async () => {
    await requestCode()
    resetTimer()
  }

  return (
    <div className="sm:mx-auto sm:w-full sm:max-w-[480px] px-4 -mt-10">
      <div className="px-6 py-12 sm:px-12">
        <form className="space-y-6 text-center" onSubmit={(e) => e.preventDefault()}>
          <div>
            <div className="text-sm">
              {toPersianNumber(texts.verificationCodeIsSentText(mobile.slice(-10)))}
            </div>
            <button
              className="flex w-full justify-center px-3 py-1.5 text-sm leading-6 text-[#9b956d] hover:opacity-25 active:opacity-25"
              type="button"
              onClick={() => setActiveIndex(0)}
            >
              {texts.changePhoneNumberText}
            </button>
            <div
              className={cn(hasError ? 'shake' : '', "my-6 flex justify-between gap-3")}
              dir="ltr"
            >
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-input-${index}`}
                  type="tel"
                  value={toPersianNumber(digit)}
                  onChange={(e) => handleChange(index, e)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className={cn(
                    otp.every((d) => d)
                      ? successSubmit
                        ? 'border-green-600'
                        : hasError
                          ? 'border-red-600'
                          : 'border-neutral-400/50'
                      : 'border-neutral-400/50',
                    "w-full aspect-square text-center text-md border rounded-md bg-transparent transition-colors focus:outline-none"
                  )}
                  maxLength={1}
                  required
                />
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center">
            {counter > 0 ? (
              <span className="px-3 py-1.5 leading-6">
                {toPersianNumber(counter)} {" ثانیه"}
              </span>
            ) : (
              <span className="flex text-sm items-center">
                <p>{texts.askForResendVerificationCodeText}</p>
                <button
                  className="px-3 py-1.5 font-semibold leading-6 text-[#9b956d] hover:bg-[#9b956d]/75 active:bg-[#9b956d]/75"
                  type="button"
                  onClick={onClickResendCode}
                >
                  {texts.resendVerificationCodeText}
                </button>
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}