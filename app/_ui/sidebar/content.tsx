import {
  ChevronDown,
  ChevronLeft,
  Ellipsis,
  FileText,
  FileTextIcon,
  FileUp,
  Gavel,
  Heart,
  History,
  ImageUp,
  LogOut,
  MessageSquarePlus,
  Scale,
  School,
  Settings,
  Trash2,
  Users
} from "lucide-react"

import { Button } from "@/app/_ui/components/button"
import { cn } from "@/app/_lib/utils"
import { Input } from "@/app/_ui/components/input"

import {
  claimPaymentTemplate,
  obligationFulfillmentTemplate,
  propertyRestitutionTemplate,
  contractTerminationTemplate,
  generalLawsuitTemplate,
  employmentContractTemplate,
  rentalAgreementTemplate,
  partnershipAgreementTemplate,
  salesAgreementTemplate,
  generalContractTemplate,
  fraudComplaintTemplate,
  theftComplaintTemplate,
  defamationComplaintTemplate,
  cyberCrimeComplaintTemplate,
  generalComplaintTemplate,
  criminalDefenseTemplate,
  appealPetitionTemplate,
  civilDefenseTemplate,
  sentenceReductionTemplate,
  generalPetitionTemplate,
} from '@/app/_lib/legal-templates'

import { LegalTemplate, LegalTemplateForm } from "@/app/_ui/chat/legalTemplateForm"
import { Conversation } from "@/app/_lib/services/api"

import { useRouter } from "next/navigation"
import { useUserStore } from "@/app/_lib/hooks/store"
import { RefObject } from "react"

import { ContractUploadModal } from "@/app/_ui/chat/contractUploadModal"
import { logoutUser } from "@/app/_lib/user"

interface SidebarProps {
  contentRef?: any
  isScrolled?: boolean
  isMobile: boolean
  collapsed: boolean
  onToggle: () => void
  onGoToMainPage?: () => void
  toggleSection: (section: string) => void
  expandedSections: string[]
  recentChats: Conversation[]
  onLoadConversation: (conversationId: string) => void
  setEditingTitle: (title: string) => void
  handleRename: (id: string) => void
  handleDeleteConversation: (id: string) => void;
  setEditingChatId: (id: string | null) => void
  editingChatId: string | null
  onTemplateClick: (template: LegalTemplate) => void
  editInputRef: RefObject<HTMLInputElement | null>
  editingTitle: string
  selectedTemplate: LegalTemplate | null
  isFormModalOpen: boolean
  setIsFormModalOpen: (open: boolean) => void
  handleNewChatClick: any
  handleFormSubmit: (data: any) => void
  isUploadModalOpen: boolean
  setIsUploadModalOpen: (open: boolean) => void
  handleContractUpload: (file: File) => void
  onStartChatWithPrompt: (
    prompt: string | string[],
    analysisResult?: any
  ) => void
}

const advisorySuggestions = [
  'نظریات مشورتی قوه قضاییه در مورد امور کیفری چگونه دسته‌بندی می‌شوند؟',
  'آخرین نظریات مشورتی در زمینه حقوق خانواده چیست؟',
  'نظریات مشورتی مرتبط با آیین دادرسی مدنی را توضیح بده.',
  'نقش نظریات مشورتی در رویه قضایی ایران چیست؟',
]

const rulingsSuggestions = [
  'آرای وحدت رویه چه جایگاهی در نظام حقوقی ایران دارند؟',
  'روند تصویب و انتشار آرای وحدت رویه چگونه است؟',
  'چند نمونه از آرای وحدت رویه مهم در حقوق کیفری را معرفی کن.',
  'تفاوت آرای وحدت رویه با نظریات مشورتی چیست؟',
]

const barExamSuggestions = [
  'یک برنامه‌ی سه‌ماهه برای آمادگی آزمون وکالت پیشنهاد بده.',
  'مهم‌ترین منابع آزمون وکالت در حقوق مدنی چیست؟',
  'چطور تست‌های آیین دادرسی مدنی را بهتر می‌توان تمرین کرد؟',
  'راهکارهای مدیریت زمان در جلسه آزمون وکالت چیست؟',
]

const menuSections = [
  {
    title: "لایحه",
    icon: FileText,
    items: ["دفاعیه کیفری", "اعتراضی به رأی", "دفاعیه حقوقی", "تخفیف مجازات", "سایر"],
  },
  {
    title: "دادخواست",
    icon: Scale,
    items: ["مطالبه وجه", "الزام به ایفای تعهد", "خلع ید و استرداد ملک", "فسخ قرارداد و خسارت", "سایر"],
  },
  {
    title: "شکواییه",
    icon: Gavel,
    items: ["کلاهبرداری", "سرقت و خیانت در امانت", "توهین و افترا", "جرایم اینترنتی", "سایر"],
  },
  {
    title: "قرارداد",
    icon: FileTextIcon,
    items: ["کار", "اجاره", "مشارکت", "خرید و فروش", "سایر"],
  },
]

export default function SidebarContent({
  isMobile,
  isScrolled,
  contentRef,
  collapsed,
  onToggle,
  toggleSection,
  expandedSections,
  recentChats,
  onLoadConversation,
  setEditingTitle,
  handleRename,
  handleDeleteConversation,
  setEditingChatId,
  editingChatId,
  onTemplateClick,
  editInputRef,
  editingTitle,
  selectedTemplate,
  isFormModalOpen,
  onStartChatWithPrompt,
  setIsFormModalOpen,
  handleNewChatClick,
  handleFormSubmit,
  isUploadModalOpen,
  setIsUploadModalOpen,
  handleContractUpload,
}: SidebarProps) {
  const router = useRouter()
  const user = useUserStore((state) => state.user)

  async function onClickLogout() {
    if (window.confirm("خروج از برنامه مطمئن هستید؟")) {
      logoutUser()
        .then(() => {
          window.location.replace('/')
          if (isMobile) {
            onToggle()
          }
        })
        .catch(() => {
          alert("❌ مشکلی در خروج از حساب کاربری پیش آمد. لطفاً دوباره تلاش کنید.")
        })
    }
  }

  function handleClickToContact() {
    router.push("/about#about-footer")
  }

  return (
    <>
      <div
        ref={contentRef}
        className={cn(
          collapsed ? "overflow-hidden" : "overflow-y-auto sidebar-scroll scrollbar",
          !isMobile && collapsed ? "opacity-0" : "opacity-100 sm:delay-400 transition-opacity",
          "relative flex-1 overflow-x-hidden"
        )}
      >

        <div className="grid px-2">
          <div className={cn(
            "py-3 border-b transition-all duration-300 sticky top-0 bg-white md:dark:bg-[#191919] dark:bg-black z-10",
            isScrolled ? "border-neutral-400/25" : "border-white dark:border-[#191919]"
          )}
          >
            <Button
              variant="ghost"
              className="w-full flex items-center bg-gradient-to-l from-[#C8A175]/10 to-[#C8A175]/25 aspect-square gap-2 px-3 h-10 justify-start transition-all"
              onClick={() => {
                onToggle()
                handleNewChatClick()
              }}
            >
              <MessageSquarePlus className="size-5" />
              <span className="mb-0.5">
                پرسش و پاسخ جدید
              </span>
            </Button>
          </div>

          {recentChats.length !== 0 && (
            <>
              <div className="w-full overflow-hidden">
                <Button
                  variant="ghost"
                  className="w-full justify-between pr-3 pl-2 h-auto my-2"
                  onClick={() => toggleSection('recent-chats')}
                >
                  <div className="flex items-center gap-3">
                    <History className="size-5" />
                    <h3>گفتگوهای اخیر</h3>
                  </div>
                  <ChevronDown className={cn(
                    expandedSections.includes('recent-chats') ? 'rotate-0' : 'rotate-90',
                    "size-4 transition-all"
                  )} />
                </Button>

                {expandedSections.includes('recent-chats') && (
                  <div className="relative max-h-52 overflow-x-hidden pb-2 overflow-y-auto scrollbar">
                    {recentChats.length === 0 ? (
                      <div className="flex items-center justify-center h-10 text-xs text-neutral-400/50">
                        گفتگویی صورت نگرفته
                      </div>
                    ) : (
                      recentChats.map((chat) => (
                        <div
                          key={chat.chat_id}
                          className="group w-full flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-neutral-400/25 active:bg-neutral-400/25 cursor-pointer"
                          onClick={() => { editingChatId !== chat.chat_id && onLoadConversation(chat.chat_id); onToggle() }}
                        >
                          {editingChatId === chat.chat_id ? (
                            <Input
                              ref={editInputRef}
                              type="text"
                              value={editingTitle}
                              onChange={(e) => setEditingTitle(e.target.value)}
                              onBlur={() => handleRename(chat.chat_id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleRename(chat.chat_id)
                                if (e.key === 'Escape') setEditingChatId(null)
                              }}
                              className="w-full h-8"
                            />
                          ) : (
                            <>
                              <div className="flex-1 max-w-5/6 min-w-5/6">
                                <p className="text-sm font-medium truncate">
                                  {chat.title || `گفتگو ${chat.chat_id.substring(0, 8)}`}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(chat.created_at).toLocaleString('fa-IR')}
                                </p>
                              </div>
                              <div className="flex mr-auto gap-x-1 items-center md:opacity-0 md:group-hover:opacity-100 opacity-100 transition-opacity">
                                {/* <Button
                            variant="ghost"
                            size="icon"
                            className="size-6 p-1.5 border"
                            onClick={(e) => {
                              e.stopPropagation()
                              setEditingChatId(chat.chat_id)
                              setEditingTitle(chat.title || '')
                            }}
                          >
                            <Edit2 className="size-4" />
                          </Button> */}
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="size-6 p-0 text-red-500/70 hover:text-red-500"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleDeleteConversation(chat.chat_id)
                                    if (isMobile) onToggle()
                                  }}
                                >
                                  <Trash2 className="size-4" />
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                      ))
                    )}

                    {/* <div className='pointer-events-none absolute bottom-0 mt-auto w-full h-8 bg-gradient-to-t from-white via-white dark:from-[#191919] dark:via-[#191919] to-transparent' /> */}
                  </div>
                )}
              </div>

              <div className="mx-auto">
                <Ellipsis className="text-[#C8A175]/50" />
              </div>
            </>
          )}

          <div className="grid gap-y-1 py-2">
            <Button
              variant="ghost"
              className="w-full justify-start px-3 h-auto"
              onClick={() => setIsUploadModalOpen(true)}
            >
              <div className="flex items-center gap-3">
                <FileUp className="size-5" />
                <h3 className="text-md">تحلیل قرارداد</h3>
              </div>
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start px-3 h-auto"
              onClick={() => setIsUploadModalOpen(true)}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <ImageUp className="size-5" />
                  <h3 className="text-md">تحلیل سند</h3>
                </div>
              </div>
            </Button>
          </div>

          <div className="pt-4">
            <div className="mr-2 flex items-center gap-3 pb-2">
              <h3 className="text-sm dark:text-md font-semibold">تنظیم سند</h3>
            </div>

            {expandedSections.includes('legal-templates') && (
              <div className="mt-1">
                {menuSections.map((section, index) => (
                  <div key={index}>
                    <Button
                      variant="ghost"
                      className="w-full justify-between pr-3 pl-2 h-auto"
                      onClick={() => toggleSection(section.title)}
                    >
                      <div className="flex items-center gap-3">
                        <section.icon className="size-5" />
                        <span className="text-md font-medium">{section.title}</span>
                      </div>
                      <ChevronDown className={cn(
                        expandedSections.includes(section.title) ? 'rotate-0' : 'rotate-90',
                        "size-4 transition-all"
                      )} />
                    </Button>

                    {expandedSections.includes(section.title) && section.items && (
                      <div className="mb-5 mr-6 space-x-0.5">
                        {section.items.map((item, itemIndex) => (
                          <Button
                            key={itemIndex}
                            variant="ghost"
                            className="w-full justify-start border-0 p-2 h-auto text-sm text-muted-foreground hover:text-sidebar-foreground"
                            onClick={() => {
                              if (section.title === 'لایحه') {
                                if (item === 'دفاعیه کیفری') onTemplateClick(criminalDefenseTemplate)
                                else if (item === 'اعتراضی به رأی') onTemplateClick(appealPetitionTemplate)
                                else if (item === 'دفاعیه حقوقی') onTemplateClick(civilDefenseTemplate)
                                else if (item === 'تخفیف مجازات') onTemplateClick(sentenceReductionTemplate)
                                else if (item === 'سایر') onTemplateClick(generalPetitionTemplate)
                              } else if (section.title === 'دادخواست') {
                                if (item === 'مطالبه وجه') onTemplateClick(claimPaymentTemplate)
                                else if (item === 'الزام به ایفای تعهد') onTemplateClick(obligationFulfillmentTemplate)
                                else if (item === 'خلع ید و استرداد ملک') onTemplateClick(propertyRestitutionTemplate)
                                else if (item === 'فسخ قرارداد و خسارت') onTemplateClick(contractTerminationTemplate)
                                else if (item === 'سایر') onTemplateClick(generalLawsuitTemplate)
                              } else if (section.title === 'شکواییه') {
                                if (item === 'کلاهبرداری') onTemplateClick(fraudComplaintTemplate)
                                else if (item === 'سرقت و خیانت در امانت') onTemplateClick(theftComplaintTemplate)
                                else if (item === 'توهین و افترا') onTemplateClick(defamationComplaintTemplate)
                                else if (item === 'جرایم اینترنتی') onTemplateClick(cyberCrimeComplaintTemplate)
                                else if (item === 'سایر') onTemplateClick(generalComplaintTemplate)
                              } else if (section.title === 'قرارداد') {
                                if (item === 'کار') onTemplateClick(employmentContractTemplate)
                                else if (item === 'اجاره') onTemplateClick(rentalAgreementTemplate)
                                else if (item === 'مشارکت') onTemplateClick(partnershipAgreementTemplate)
                                else if (item === 'خرید و فروش') onTemplateClick(salesAgreementTemplate)
                                else if (item === 'سایر') onTemplateClick(generalContractTemplate)
                              }
                            }}
                          >
                            {item}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mx-auto pt-3">
            <Ellipsis className="text-[#C8A175]/50" />
          </div>

          <div className="grid gap-y-0.5 my-3">
            <div>
              <Button
                variant="ghost"
                className="w-full justify-start px-3 h-auto"
                onClick={() => {
                  if (isMobile) onToggle();
                  onStartChatWithPrompt(advisorySuggestions)
                }}
              >
                <div className="flex items-center gap-3">
                  <Users className="size-5" />
                  <h3 className="text-md">بانک نظریات مشورتی</h3>
                </div>
              </Button>
            </div>

            <div>
              <Button
                variant="ghost"
                className="w-full justify-start px-3 h-auto"
                onClick={() => {
                  if (isMobile) onToggle();
                  onStartChatWithPrompt(rulingsSuggestions)
                }}
              >
                <div className="flex items-center gap-3">
                  <Heart className="size-5" />
                  <h3 className="text-md">بانک آرای وحدت رویه</h3>
                </div>
              </Button>
            </div>

            <div>
              <Button
                variant="ghost"
                className="w-full justify-start px-3 h-auto"
                onClick={() => {
                  if (isMobile) onToggle();
                  onStartChatWithPrompt(barExamSuggestions)
                }}
                disabled
              >
                <div className="flex items-center gap-3">
                  <School className="size-5" />
                  <h3 className="text-md">آمادگی آزمون وکالت</h3>
                </div>
                <span className="text-[10px] text-neutral-500 dark:text-neutral-200 bg-neutral-400/25 px-2 py-1 rounded-full mr-auto">به زودی</span>
              </Button>
            </div>
          </div>

        </div>

        <div className="pb-20 md:pb-2 px-2">
          <div className="flex items-center gap-x-2 my-2 px-3">
            <Settings className="size-5" />
            <h3 className="font-semibold">تنظیمات</h3>
          </div>

          <div>
            <Button onClick={() => router.push(!user?.id ? '/pricing' : '/profile')} variant="ghost" className="group w-full border-0 justify-between pr-3 pl-2 h-auto text-sm">
              {!user?.id ? "خرید اشتراک" : "اطلاعات پرداخت شما"}
              <ChevronLeft className="size-4 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all" />
            </Button>
            <Button variant="ghost" className="group w-full border-0 justify-between pr-3 pl-2 h-auto text-sm">
              فرق دادنوس با Chatgpt
              <ChevronLeft className="size-4 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all" />
            </Button>
            <Button onClick={handleClickToContact} variant="ghost" className="group w-full border-0 justify-between pr-3 pl-2 h-auto text-sm">
              تماس با ما
              <ChevronLeft className="size-4 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all" />
            </Button>
            {user.id &&
              <Button
                variant="ghost"
                onClick={onClickLogout}
                className="w-full border-0 justify-start pr-3 pl-2 h-auto text-sm text-red-700/75"
              >
                <LogOut className="size-5 transition-all" />
                <span className="font-semibold">
                  خروج
                </span>
              </Button>
            }
          </div>
        </div>
      </div>

      {selectedTemplate && (
        <LegalTemplateForm
          template={selectedTemplate}
          isOpen={isFormModalOpen}
          onClose={() => setIsFormModalOpen(false)}
          onSubmit={handleFormSubmit}
        />
      )}

      <ContractUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleContractUpload}
      />
    </>
  )
}