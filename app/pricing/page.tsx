'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { cn } from "@/app/_lib/utils"

import Image from "next/image"
import sectionImage from '@/public/pricing.svg'

import { Button } from "@/app/_ui/components/button"
import { OrgSubscriptionDialog } from "@/app/_ui/pricing/showOrgForm"

const plans = [
  {
    name: "یک ماهه",
    price: 385000,
    buttonText: "خرید",
    features: [
      "دسترسی به تمامی امکانات پایه",
      "پشتیبانی ایمیلی",
      "امنیت استاندارد",
      "گزارش تراکنش‌ها",
      "پشتیبانی از ارزهای رایج",
    ],
  },
  {
    name: "شش ماهه",
    price: 1850000,
    discount: 20,
    buttonText: "خرید",
    features: [
      "دسترسی به تمامی امکانات پیشرفته",
      "پشتیبانی اولویت‌دار",
      "امنیت پیشرفته",
      "گزارش کامل تراکنش‌ها با قابلیت خروجی",
      "پشتیبانی از همه ارزهای محبوب",
    ],
  },
  {
    name: "یک ساله",
    price: 2750000,
    discount: 40,
    buttonText: "خرید",
    features: [
      "دسترسی به تمامی امکانات ویژه",
      "پشتیبانی VIP",
      "امنیت حداکثری",
      "گزارشات پیشرفته و تحلیلی",
      "بهترین صرفه‌جویی مالی",
    ],
  },
  {
    name: "سازمانی",
    buttonText: "ارسال درخواست",
    features: [
      "امکانات سفارشی متناسب با نیاز سازمان",
      "پشتیبانی اختصاصی 24/7",
      "امنیت و دسترسی ویژه",
      "گزارشات تحلیلی کامل",
      "مدیریت چندکاربره و دسترسی‌ها",
    ],
  },
]

export default function Pricing() {
  const router = useRouter()
  const [selectedPlan, setSelectedPlan] = useState(plans[0])
  const [showOrgForm, setShowOrgForm] = useState(false)

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('fa-IR').format(price)

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-4 pb-8 pt-2.5 md:pt-8">
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="absolute top-0.5 left-2 p-0 size-12 flex items-center justify-center rounded-full"
      >
        <ArrowLeft className="size-6" />
      </Button>

      <h1 className="text-3xl md:text-6xl font-black mb-5">خرید اشتراک</h1>

      <Image
        width={1000}
        height={500}
        className="md:absolute object-cover w-full aspect-[5/4] max-w-xl h-auto mb-8 mt-0 md:mt-20"
        src={sectionImage}
        alt=""
      />

      {/* Desktop: Grid of Cards */}
      <div className="hidden sm:grid grid-cols-4 gap-8 w-full max-w-6xl mb-10">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className="relative bg-neutral-700/50 backdrop-blur-2xl rounded-2xl p-6 flex flex-col justify-between shadow-lg"
          >
            {/* Badge تخفیف */}
            {plan.discount && (
              <span className="absolute -top-3 right-3 bg-emerald-600 text-white text-xs px-3 py-1 rounded-full shadow">
                {plan.discount}٪ تخفیف
              </span>
            )}

            <div className="mb-10 h-16">
              <h2 className="text-xl font-black">{plan.name}</h2>
              {plan.price && (
                <p className="text-3xl font-bold mt-2">
                  {formatPrice(plan.price)}
                  <span className="text-base font-normal"> / تومان</span>
                </p>
              )}
            </div>

            <ul className="flex-1 mb-10 space-y-2 text-sm">
              {plan.features.map((feature, fidx) => (
                <li key={fidx} className="flex items-center gap-2">
                  <span className="text-green-500">✔</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {plan.name === "سازمانی" ? (
              <button
                onClick={() => setShowOrgForm(true)}
                className="mt-auto bg-[#9b956d] text-white font-semibold py-2 rounded-xl hover:bg-[#9b956d]/75 active:bg-[#9b956d]/75 transition-colors cursor-pointer"
              >
                ارسال درخواست
              </button>
            ) : (
              <button className="mt-auto bg-white text-black font-semibold py-2 rounded-xl hover:bg-neutral-100/50 transition-colors cursor-pointer">
                {plan.buttonText}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Mobile: Radio Buttons */}
      <div className="sm:hidden w-full max-w-md mb-20">
        <div className="space-y-3">
          {plans.map((plan, idx) => (
            <label
              key={idx}
              className={cn(
                "relative block border rounded-2xl p-4 cursor-pointer transition-colors",
                selectedPlan.name === plan.name
                  ? "border-neutral-500 bg-neutral-400/25"
                  : "border-neutral-400/50"
              )}
            >
              {/* Badge تخفیف */}
              {plan.discount && (
                <span className="absolute -top-2 -left-3 bg-emerald-600 text-white text-xs px-2 py-1 rounded-full shadow">
                  {plan.discount}٪ تخفیف
                </span>
              )}
              <input
                type="radio"
                name="plan"
                value={plan.name}
                className="hidden"
                checked={selectedPlan.name === plan.name}
                onChange={() => setSelectedPlan(plan)}
              />
              <div className="flex justify-between items-center">
                <span className="font-semibold">{plan.name}</span>
                {plan.price ? (
                  <span className="text-md">{formatPrice(plan.price)} تومان</span>
                ) : (
                  <span className="text-md">{plan.buttonText}</span>
                )}
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Fixed Mobile Pay Button */}
      <div className="sm:hidden fixed bottom-8 w-full px-4">
        {selectedPlan.name === "سازمانی" ? (
          <button
            className="w-full bg-[#9b956d] text-white font-bold py-3 rounded-full shadow-md hover:bg-[#9b956d]/75 active:bg-[#9b956d]/75 transition-colors"
            onClick={() => setShowOrgForm(true)}
          >
            ارسال درخواست سازمانی
          </button>
        ) : (
          <button className="w-full bg-[#9b956d] text-white font-bold py-3 rounded-full shadow-md hover:bg-[#9b956d]/75 active:bg-[#9b956d]/75 transition-colors">
            پرداخت {formatPrice(selectedPlan.price!)} تومان
          </button>
        )}
      </div>

      {/* فرم سازمانی ساده */}
      <OrgSubscriptionDialog
        open={showOrgForm}
        onOpenChange={setShowOrgForm}
      />
    </div>
  )
}