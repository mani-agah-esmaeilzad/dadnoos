import { LegalTemplate } from '@/app/_ui/chat/legalTemplateForm'
import * as z from 'zod'

export const propertyRestitutionTemplate: LegalTemplate = {
  title: 'دادخواست خلع ید و استرداد ملک',
  description: 'برای بازپس‌گیری ملک از تصرف غیرقانونی',
  fields: [
    // { name: 'courtBranch', label: 'شعبه دادگاه', placeholder: 'مثلا: اجرای احکام', type: 'text', validation: z.string().min(1, 'شعبه دادگاه را وارد کنید') },
    // { name: 'caseNumber', label: 'کلاسه پرونده', placeholder: 'در صورت موجود', type: 'text', validation: z.string().optional() },
    // { name: 'plaintiffName', label: 'نام کامل خواهان', placeholder: 'نام و نام خانوادگی', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'plaintiffAddress', label: 'نشانی خواهان', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'ownershipDocument', label: 'مشخصات سند مالکیت', placeholder: 'شماره سند، تاریخ، محل ثبت', type: 'textarea', validation: z.string().min(10, 'مشخصات سند را وارد کنید') },
    // { name: 'defendantName', label: 'نام کامل خوانده/متعهد', placeholder: 'نام و نام خانوادگی', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'defendantAddress', label: 'نشانی خوانده/متعهد', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'propertyLocation', label: 'مکان ملک', placeholder: 'پلاک ثبتی یا آدرس کامل', type: 'textarea', validation: z.string().min(10, 'مکان ملک را مشخص کنید') },
    { name: 'possessionType', label: 'نوع تصرف', placeholder: 'بدون مجوز، پس از انقضاء عقد، ورود عدوانی', type: 'text', validation: z.string().min(3, 'نوع تصرف را مشخص کنید') },
    { name: 'localReport', label: 'گزارش محلی/شهادت شهود', placeholder: 'ضمیمه گزارش یا شهادت', type: 'text', validation: z.string().optional() },
    { name: 'possessionStartDate', label: 'تاریخ شروع تصرف', placeholder: 'تاریخ شروع تصرف غیرقانونی', type: 'text', validation: z.string().optional() },
    { name: 'courtOrderRequested', label: 'درخواست تأمین', placeholder: 'بله یا خیر - آیا درخواست قرار تأمین دارید؟', type: 'text', validation: z.string().optional() },
    { name: 'additionalInfo', label: 'اطلاعات تکمیلی', placeholder: 'هرگونه اطلاعات دیگری', type: 'textarea', validation: z.string().optional() },
  ]
}
