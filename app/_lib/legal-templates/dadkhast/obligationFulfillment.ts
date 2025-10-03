import { LegalTemplate } from '@/app/_ui/chat/legalTemplateForm'
import * as z from 'zod'

export const obligationFulfillmentTemplate: LegalTemplate = {
  title: 'دادخواست الزام به ایفای تعهد',
  description: 'برای الزام طرف مقابل به اجرای تعهدات قراردادی',
  fields: [
    // { name: 'courtBranch', label: 'شعبه دادگاه', placeholder: 'مثلا: ۲', type: 'text', validation: z.string().min(1, 'شعبه دادگاه را وارد کنید') },
    // { name: 'caseNumber', label: 'کلاسه پرونده', placeholder: 'در صورت موجود', type: 'text', validation: z.string().optional() },
    // { name: 'plaintiffName', label: 'نام کامل خواهان', placeholder: 'نام و نام خانوادگی', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'plaintiffId', label: 'کدملی/شناسه خواهان', placeholder: 'کد ملی یا شماره شناسنامه', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'plaintiffAddress', label: 'نشانی خواهان', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'plaintiffPhone', label: 'تلفن خواهان', placeholder: 'شماره تماس', type: 'text', validation: z.string().min(7, 'شماره تلفن را وارد کنید') },
    // { name: 'defendantName', label: 'نام کامل خوانده', placeholder: 'نام و نام خانوادگی یا نام شرکت', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'defendantId', label: 'شناسه/کدملی خوانده', placeholder: 'کد ملی یا شماره ثبت شرکت', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'defendantAddress', label: 'نشانی خوانده', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'defendantPhone', label: 'تلفن خوانده', placeholder: 'شماره تماس', type: 'text', validation: z.string().min(7, 'شماره تلفن را وارد کنید') },
    { name: 'contractName', label: 'نام قرارداد', placeholder: 'نام', type: 'text', validation: z.string().min(8, 'نام قرارداد را وارد کنید') },
    { name: 'contractDate', label: 'تاریخ قرارداد', placeholder: 'مثلا: ۱۴۰۲/۰۶/۱۵', type: 'text', validation: z.string().min(8, 'تاریخ قرارداد را وارد کنید') },
    { name: 'contractClause', label: 'بند قرارداد', placeholder: 'مثلا: بند ۵ قرارداد', type: 'text', validation: z.string().min(3, 'بند قرارداد را مشخص کنید') },
    { name: 'obligationDescription', label: 'شرح تعهد', placeholder: 'چه کاری باید انجام شود', type: 'textarea', validation: z.string().min(10, 'شرح تعهد را وارد کنید') },
    { name: 'warningLetters', label: 'مکاتبات اخطاریه', placeholder: 'تاریخ و تعداد اخطارها', type: 'textarea', validation: z.string().optional() },
    { name: 'communications', label: 'مکاتبات', placeholder: 'مکاتبات مرتبط', type: 'text', validation: z.string().optional() },
    { name: 'deadlineRequested', label: 'ضرب‌الاجل درخواستی', placeholder: 'مدت زمانی برای انجام تعهد', type: 'text', validation: z.string().optional() },
    { name: 'additionalInfo', label: 'اطلاعات تکمیلی', placeholder: 'هرگونه اطلاعات دیگری', type: 'textarea', validation: z.string().optional() },
  ]
}
