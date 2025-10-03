import { LegalTemplate } from '@/app/_ui/chat/legalTemplateForm'
import * as z from 'zod'

export const claimPaymentTemplate: LegalTemplate = {
  title: 'دادخواست مطالبه وجه',
  description: 'برای مطالبه مبلغ معوق از بدهکار',
  fields: [
    // { name: 'courtBranch', label: 'شعبه دادگاه', placeholder: 'مثلا: ۱', type: 'text', validation: z.string().min(1, 'شعبه دادگاه را وارد کنید') },
    // { name: 'caseNumber', label: 'کلاسه پرونده', placeholder: 'در صورت موجود', type: 'text', validation: z.string().optional() },
    // { name: 'plaintiffName', label: 'نام کامل خواهان', placeholder: 'نام و نام خانوادگی', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'plaintiffId', label: 'کدملی/شناسه خواهان', placeholder: 'کد ملی یا شماره شناسنامه', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'plaintiffAddress', label: 'نشانی خواهان', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'plaintiffPhone', label: 'تلفن خواهان', placeholder: 'شماره تماس', type: 'text', validation: z.string().min(7, 'شماره تلفن را وارد کنید') },
    // { name: 'defendantName', label: 'نام کامل خوانده', placeholder: 'نام و نام خانوادگی یا نام شرکت', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'defendantId', label: 'شناسه/کدملی خوانده', placeholder: 'کد ملی یا شماره ثبت شرکت', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'defendantAddress', label: 'نشانی خوانده', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'defendantPhone', label: 'تلفن خوانده', placeholder: 'شماره تماس', type: 'text', validation: z.string().min(7, 'شماره تلفن را وارد کنید') },
    // { name: 'claimAmount', label: 'مبلغ مورد مطالبه', placeholder: 'به ریال', type: 'text', validation: z.string().min(1, 'مبلغ را وارد کنید') },
    { name: 'contractDate', label: 'تاریخ قرارداد/معامله', placeholder: 'مثلا: ۱۴۰۲/۰۶/۱۵', type: 'text', validation: z.string().min(8, 'تاریخ را وارد کنید') },
    { name: 'contractDescription', label: 'شرح قرارداد/معامله', placeholder: 'یک جمله خلاصه', type: 'textarea', validation: z.string().min(10, 'شرح قرارداد را وارد کنید') },
    { name: 'evidences', label: 'لیست مدارک', placeholder: 'مثلا: قرارداد مورخ ...', type: 'text', validation: z.string().min(5, 'حداقل یک مدرک را ذکر کنید') },
    { name: 'defaultDate', label: 'تاریخ سررسید', placeholder: 'تاریخ که پرداخت باید انجام می‌شد', type: 'text', validation: z.string().optional() },
    { name: 'additionalInfo', label: 'اطلاعات تکمیلی', placeholder: 'هرگونه اطلاعات دیگری', type: 'textarea', validation: z.string().optional() },
  ]
}
