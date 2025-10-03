import { LegalTemplate } from '@/app/_ui/chat/legalTemplateForm'
import * as z from 'zod'

export const fraudComplaintTemplate: LegalTemplate = {
  title: 'شکواییه کلاهبرداری',
  description: 'برای شکایت از جرایم مالی و کلاهبرداری',
  fields: [
    // { name: 'authorityBranch', label: 'شعبه مرجع', placeholder: 'واحد جرایم اقتصادی/عمومی', type: 'text', validation: z.string().min(1, 'شعبه را وارد کنید') },
    // { name: 'complainantName', label: 'نام و نام خانوادگی شاکی', placeholder: 'نام کامل', type: 'text', validation: z.string().min(3, 'نام کامل را وارد کنید') },
    // { name: 'complainantId', label: 'کدملی/شناسه شاکی', placeholder: 'کد ملی یا شماره شناسنامه', type: 'text', validation: z.string().min(5, 'کد شناسایی را وارد کنید') },
    // { name: 'complainantAddress', label: 'نشانی شاکی', placeholder: 'آدرس کامل', type: 'textarea', validation: z.string().min(10, 'آدرس کامل را وارد کنید') },
    // { name: 'complainantPhone', label: 'تلفن/ایمیل شاکی', placeholder: 'شماره تماس یا ایمیل', type: 'text', validation: z.string().min(7, 'اطلاعات تماس را وارد کنید') },
    // { name: 'accusedInfo', label: 'مشخصات متهم', placeholder: 'نام/شماره حساب/شماره ثبت/آی‌پی/اطلاعات تماس', type: 'textarea', validation: z.string().min(5, 'مشخصات متهم را وارد کنید') },
    { name: 'fraudDate', label: 'تاریخ وقوع', placeholder: 'تاریخ کلاهبرداری', type: 'text', validation: z.string().min(8, 'تاریخ را وارد کنید') },
    { name: 'fraudMethod', label: 'روش کلاهبرداری', placeholder: 'چگونه کلاهبرداری انجام شد', type: 'textarea', validation: z.string().min(10, 'روش کلاهبرداری را شرح دهید') },
    { name: 'fraudAmount', label: 'مبلغ کلاهبرداری', placeholder: 'به ریال', type: 'text', validation: z.string().min(1, 'مبلغ را وارد کنید') },
    { name: 'fraudDescription', label: 'شرح کلاهبرداری', placeholder: 'توضیح کامل نحوه وقوع', type: 'textarea', validation: z.string().min(20, 'شرح کلاهبرداری باید حداقل ۲۰ کاراکتر باشد') },
    { name: 'postFraudActions', label: 'اقدامات پس از وقوع', placeholder: 'اخطار کتبی، مکاتبه، مراجعه به بانک', type: 'textarea', validation: z.string().optional() },
    { name: 'evidences', label: 'لیست مدارک', placeholder: 'رسید/فیش/حواله', type: 'text', validation: z.string().min(3, 'حداقل یک مدرک را ذکر کنید') },
    // { name: 'evidence2', label: 'مدرک ۲', placeholder: 'قرارداد/قبض/پیامک/ایمیل', type: 'text', validation: z.string().optional() },
    // { name: 'evidence3', label: 'مدرک ۳', placeholder: 'صورت جلسه/استعلام بانکی/شهادت', type: 'text', validation: z.string().optional() },
    { name: 'additionalInfo', label: 'اطلاعات تکمیلی', placeholder: 'هرگونه اطلاعات دیگری', type: 'textarea', validation: z.string().optional() },
  ]
}
