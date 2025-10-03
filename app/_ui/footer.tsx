import { MapPin, Phone, Smartphone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import { toPersianNumber } from "@/app/_lib/utils"

export default function Footer() {
  return (
    <footer className="bg-neutral-950/75 dark:bg-neutral-900/50 text-neutral-100 pt-24 pb-6 mt-10">
      <div id="about-footer" className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-y-6 gap-x-20">

        {/* لوگو، شبکه‌های اجتماعی و توضیحات */}
        <div className="md:col-span-2">
          <img src="/logo.png" alt="Dadnoos" className="w-24 mb-2" />
          <div className="flex gap-4 mb-8">
            <a href="#" className="md:hover:text-white/50 active:text-white/50"><Facebook /></a>
            <a href="#" className="md:hover:text-white/50 active:text-white/50"><Twitter /></a>
            <a href="#" className="md:hover:text-white/50 active:text-white/50"><Instagram /></a>
            <a href="#" className="md:hover:text-white/50 active:text-white/50"><Linkedin /></a>
          </div>
          <p className="text-sm text-neutral-300 leading-relaxed">
            دادنوس، نخستین دستیار هوش مصنوعی حقوقی در ایران است که بر پایه قوانین، مقررات، لوایح، برنامه‌ها، آرای وحدت رویه و نظریات مشورتی کشور آموزش دیده است. این دستیار هوشمند با افتخار برای جامعه محترم وکلا و مشاوران حقوقی و همچنین مدیران و صاحبان کسب‌وکار طراحی شده تا در کوتاه‌ترین زمان، پاسخ‌های حقوقی دقیق همراه با ذکر منبع ارائه کند، پیش‌نویس قراردادها و اسناد حقوقی را تدوین نماید و ریسک‌های حقوقی قراردادهای موجود را برای مدیران محترم کسب‌وکارها تحلیل کند.
            دادنوس با هدف صرفه‌جویی در زمان، افزایش دقت و تکیه بر منابع موثق، این افتخار را دارد که به‌عنوان یک دستیار حقوقی هوشمند، همراه مطمئن شما در مسیر پرچالش تصمیم‌گیری‌های حقوقی باشد.
          </p>
        </div>

        {/* اطلاعات تماس */}
        <div className="md:order-2">
          <h3 className="text-lg font-semibold mb-4">ارتباط با ما</h3>
          <ul className="space-y-2 text-sm text-neutral-100">
            <li className="flex items-center gap-2">
              <MapPin className="size-4" />
              <a href="https://goo.gl/maps/..." target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-600 active:text-blue-600">
                تهران، ونک، چهارراه جهان کودک، کوچه ۱۲
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4" />
              <a href="tel:+982112345678" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-600 active:text-blue-600">
                {toPersianNumber(`021-12345678`)}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Smartphone className="size-4" />
              <a href="tel:+989121234567" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-600 active:text-blue-600">
                {toPersianNumber(`0912-1234567`)}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4" />info@dadnoos.com
            </li>
          </ul>
        </div>

        {/* نمادهای الکترونیکی */}
        <div className="md:order-1">
          <div className="flex gap-4">
            <img src="/enamad.png" alt="E-namad" className="w-20 h-auto object-contain" />
            <img src="/zplogo.png" alt="Zarinpal" className="w-16 h-auto object-contain" />
            {/* در صورت نیاز نماد سوم */}
            {/* <img src="/something.png" alt="Other" className="w-20 h-auto" /> */}
          </div>
        </div>
      </div>

      {/* خط جداکننده */}
      <div className="border-t border-neutral-400/10 mt-4 md:mt-10 pt-2 text-center text-xs text-neutral-400">
        © {toPersianNumber(new Date().getFullYear())} دادنوس. تمامی حقوق محفوظ است.
      </div>
    </footer>
  )
}
