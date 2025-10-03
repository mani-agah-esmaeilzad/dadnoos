import { LegalTemplate } from '@/app/_ui/chat/legalTemplateForm'
import * as z from 'zod'

export const contractTerminationTemplate: LegalTemplate = {
  title: 'دادخواست فسخ قرارداد و مطالبه خسارت',
  description: 'برای فسخ قرارداد و دریافت خسارت ناشی از نقض قرارداد',
  fields: [
    // { name: 'courtBranch', label: 'شعبه دادگاه', placeholder: 'مثلا: ۳', type: 'text', validation: z.string().min(1, 'شعبه دادگاه را وارد کنید') },
    // { name: 'caseNumber', label: 'کلاسه پرونده', placeholder: 'در صورت موجود', type: 'text', validation: z.string().optional() },
    // { name: 'plaintiffName', label: 'نام کامل خواهان', placeholder: 'نام و نام خانوادگی', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'plaintiffId', label: 'کدملی/شناسه خواهان', placeholder: 'کد ملی یا شماره شناسنامه', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'plaintiffAddress', label: 'نشانی خواهان', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'plaintiffPhone', label: 'تلفن خواهان', placeholder: 'شماره تماس', type: 'text', validation: z.string().min(7, 'شماره تلفن را وارد کنید') },
    // { name: 'defendantName', label: 'نام کامل خوانده', placeholder: 'نام و نام خانوادگی یا نام شرکت', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'defendantId', label: 'شناسه/کدملی خوانده', placeholder: 'کد ملی یا شماره ثبت شرکت', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'defendantAddress', label: 'نشانی خوانده', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    { name: 'contractName', label: 'نام قرارداد', placeholder: 'نام', type: 'text', validation: z.string().min(8, 'نام قرارداد را وارد کنید') },
    { name: 'defendantPhone', label: 'تلفن خوانده', placeholder: 'شماره تماس', type: 'text', validation: z.string().min(7, 'شماره تلفن را وارد کنید') },
    { name: 'contractDate', label: 'تاریخ قرارداد', placeholder: 'مثلا: ۱۴۰۲/۰۶/۱۵', type: 'text', validation: z.string().min(8, 'تاریخ قرارداد را وارد کنید') },
    { name: 'breachedClauses', label: 'بندهای نقض شده', placeholder: 'مثلا: بند ۵، ۷ و ۹', type: 'text', validation: z.string().min(3, 'بندهای نقض شده را مشخص کنید') },
    { name: 'breachDescription', label: 'شرح تخلف/خلاف قرارداد', placeholder: 'توضیح نقض قرارداد', type: 'textarea', validation: z.string().min(10, 'شرح تخلف را وارد کنید') },
    { name: 'warningLetters', label: 'اخطار کتبی', placeholder: 'ضمیمه اخطارهای کتبی', type: 'text', validation: z.string().optional() },
    { name: 'damagesAmount', label: 'مبلغ خسارت درخواستی', placeholder: 'به ریال (اختیاری)', type: 'text', validation: z.string().optional() },
    { name: 'terminationNotice', label: 'اعلام فسخ', placeholder: 'بله یا خیر - آیا فسخ را اعلام کرده‌اید؟', type: 'text', validation: z.string().optional() },
    { name: 'additionalInfo', label: 'اطلاعات تکمیلی', placeholder: 'هرگونه اطلاعات دیگری', type: 'textarea', validation: z.string().optional() },
  ]
}
