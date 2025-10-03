import { LegalTemplate } from '@/app/_ui/chat/legalTemplateForm'
import * as z from 'zod'

export const generalComplaintTemplate: LegalTemplate = {
  title: 'فرم هوشمند شکواییه سایر',
  description: 'قابل تطبیق برای انواع شکایات',
  fields: [
    // { name: 'authorityType', label: 'نوع مرجع', placeholder: 'دادسرا، پلیس، تعزیرات، شهرداری', type: 'text', validation: z.string().min(3, 'نوع مرجع را وارد کنید') },
    // { name: 'authorityBranch', label: 'شعبه مرجع', placeholder: 'شماره شعبه', type: 'text', validation: z.string().optional() },
    // { name: 'complainantName', label: 'نام و نام خانوادگی شاکی', placeholder: 'نام کامل', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'complainantId', label: 'کدملی/شناسه شاکی', placeholder: 'کد ملی یا شماره شناسنامه', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'complainantAddress', label: 'نشانی شاکی', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'complainantPhone', label: 'تلفن/ایمیل شاکی', placeholder: 'شماره تماس یا ایمیل', type: 'text', validation: z.string().min(7, 'اطلاعات تماس را وارد کنید') },
    // { name: 'accusedInfo', label: 'مشخصات متهم', placeholder: 'نام و مشخصات احتمالی', type: 'textarea', validation: z.string().min(3, 'مشخصات متهم را وارد کنید') },
    { name: 'crimeCategory', label: 'دسته جرم', placeholder: 'مالی، علیه اشخاص، اداری، ضد امنیتی، نشر و شهرت', type: 'text', validation: z.string().min(3, 'دسته جرم را وارد کنید') },
    { name: 'complaintTitle', label: 'عنوان شکایت', placeholder: 'عنوان اصلی شکایت', type: 'text', validation: z.string().min(5, 'عنوان شکایت را وارد کنید') },
    { name: 'incidentSequence', label: 'ترتیب وقایع', placeholder: 'شرح وقایع به ترتیب زمانی', type: 'textarea', validation: z.string().min(30, 'ترتیب وقایع باید حداقل ۳۰ کاراکتر باشد') },
    { name: 'incidentEffects', label: 'آثار و نتایج', placeholder: 'خسارت مادی، معنوی، اخلال در کسب و کار', type: 'textarea', validation: z.string().optional() },
    { name: 'evidenceList', label: 'فهرست ادله و مستندات', placeholder: 'شماره‌گذاری شده', type: 'textarea', validation: z.string().min(10, 'حداقل یک ادله را ذکر کنید') },
    // { name: 'legalBasis', label: 'مبانی قانونی', placeholder: 'مواد قانونی مرتبط', type: 'textarea', validation: z.string().optional() },
    { name: 'requestedActions', label: 'اقدامات درخواستی', placeholder: 'تعقیب کیفری، تأمین، توقیف اموال', type: 'textarea', validation: z.string().min(10, 'اقدامات درخواستی را مشخص کنید') },
    { name: 'urgencyNeeded', label: 'نیاز به تأمین فوری', placeholder: 'بله یا خیر - دلایل فوریت', type: 'text', validation: z.string().optional() },
    { name: 'additionalInfo', label: 'اطلاعات تکمیلی', placeholder: 'هرگونه اطلاعات دیگری', type: 'textarea', validation: z.string().optional() },
  ]
}