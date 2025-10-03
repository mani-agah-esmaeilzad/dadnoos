import { LegalTemplate } from '@/app/_ui/chat/legalTemplateForm'
import * as z from 'zod'

export const generalLawsuitTemplate: LegalTemplate = {
  title: 'فرم هوشمند دادخواست سایر',
  description: 'قابل تطبیق برای هر نوع دادخواست',
  fields: [
    // { name: 'courtType', label: 'مرجع قضایی', placeholder: 'دادگاه عمومی حقوقی، خانواده، کیفری، دادسرا، هیأت داوری', type: 'text', validation: z.string().min(3, 'مرجع قضایی را وارد کنید') },
    // { name: 'courtBranch', label: 'شعبه', placeholder: 'مثلا: ۱', type: 'text', validation: z.string().optional() },
    // { name: 'caseNumber', label: 'کلاسه پرونده', placeholder: 'در صورت موجود', type: 'text', validation: z.string().optional() },
    // { name: 'plaintiffName', label: 'نام کامل خواهان', placeholder: 'نام و نام خانوادگی', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'plaintiffId', label: 'کدملی/شناسه خواهان', placeholder: 'کد ملی یا شماره شناسنامه', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'plaintiffAddress', label: 'نشانی خواهان', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'plaintiffPhone', label: 'تلفن/ایمیل خواهان', placeholder: 'شماره تماس یا ایمیل', type: 'text', validation: z.string().min(7, 'اطلاعات تماس را وارد کنید') },
    // { name: 'defendantName', label: 'نام کامل خوانده', placeholder: 'نام و نام خانوادگی یا نام شرکت', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'defendantId', label: 'شناسه/کدملی خوانده', placeholder: 'کد ملی یا شماره ثبت شرکت', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'defendantAddress', label: 'نشانی خوانده', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'defendantPhone', label: 'تلفن/ایمیل خوانده', placeholder: 'شماره تماس یا ایمیل', type: 'text', validation: z.string().min(7, 'اطلاعات تماس را وارد کنید') },
    { name: 'lawsuitType', label: 'نوع دادخواست', placeholder: 'حقوقی، کیفری، خانوادگی، تجاری، اداری، سایر', type: 'text', validation: z.string().min(3, 'نوع دادخواست را وارد کنید') },
    { name: 'lawsuitSubject', label: 'موضوع/عنوان کوتاه', placeholder: 'عنوان دادخواست', type: 'text', validation: z.string().min(5, 'موضوع دادخواست را وارد کنید') },
    { name: 'financialAmount', label: 'مبلغ/ضرر مالی', placeholder: 'در صورت وجود، به ریال', type: 'text', validation: z.string().optional() },
    { name: 'eventDescription', label: 'شرح واقعه', placeholder: 'رویدادها به ترتیب زمانی، حداقل ۳ سطر', type: 'textarea', validation: z.string().min(50, 'شرح واقعه باید حداقل ۵۰ کاراکتر باشد') },
    { name: 'keyDates', label: 'تاریخ‌های کلیدی', placeholder: 'تاریخ‌های مهم در پرونده', type: 'textarea', validation: z.string().optional() },
    { name: 'evidenceList', label: 'مستندات و مدارک', placeholder: 'فهرست مدارک ضمیمه', type: 'textarea', validation: z.string().min(10, 'حداقل یک مدرک را ذکر کنید') },
    { name: 'mainRequest', label: 'درخواست اصلی', placeholder: 'چه نتیجه‌ای از دادگاه می‌خواهید؟', type: 'textarea', validation: z.string().min(10, 'درخواست اصلی را مشخص کنید') },
    { name: 'secondaryRequest', label: 'درخواست فرعی', placeholder: 'درخواست‌های اضافی', type: 'textarea', validation: z.string().optional() },
    { name: 'securityRequested', label: 'درخواست تأمین خواسته', placeholder: 'بله یا خیر - آیا درخواست تأمین دارید؟', type: 'text', validation: z.string().optional() },
    { name: 'additionalInfo', label: 'اطلاعات تکمیلی', placeholder: 'هرگونه اطلاعات دیگری', type: 'textarea', validation: z.string().optional() },
  ]
}