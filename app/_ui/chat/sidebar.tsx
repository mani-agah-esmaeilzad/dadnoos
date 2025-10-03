import { useState, useEffect, useRef, useCallback } from 'react'

import { apiService, Conversation } from '@/app/_lib/services/api'
import { LegalTemplate } from '@/app/_ui/chat/legalTemplateForm'

import { Button } from "@/app/_ui/components/button"

import SidebarBody from '@/app/_ui/sidebar/body'
import { AlignRightIcon } from 'lucide-react'

import { cn } from '@/app/_lib/utils'
import PricingButton from '@/app/_ui/pricing/pricing-button'
import { useUserStore } from '@/app/_lib/hooks/store'
import { useChat } from '@/app/_lib/hooks/useChat'


interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  onGoToMainPage?: () => void
  useIsMobile: () => boolean
  onLoadConversation: (conversationId: string) => void
  onStartNewConversation: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  onStartChatWithPrompt: (prompt: string | string[], analysisResult?: any) => void;
  onContractUpload: (file: File) => void
}

export default function Sidebar({
  collapsed,
  useIsMobile,
  onToggle,
  onGoToMainPage,
  onLoadConversation,
  onStartNewConversation,
  setSidebarCollapsed,
  onStartChatWithPrompt,
  onContractUpload
}: SidebarProps) {

  const [expandedSections, setExpandedSections] = useState<string[]>(['templates', 'recent-chats', 'legal-templates'])
  const [recentChats, setRecentChats] = useState<Conversation[]>([])
  const [editingChatId, setEditingChatId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [isFormModalOpen, setIsFormModalOpen] = useState(false)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<LegalTemplate | null>(null)

  const isMobile = useIsMobile()
  const editInputRef = useRef<HTMLInputElement>(null)
  const user = useUserStore((state) => state.user)
  const { deleteConversation } = useChat();

  const fetchConversations = useCallback(async () => {
    if (!user.id) return;
    try {
      const conversations = await apiService.getConversations(user.id)
      setRecentChats(conversations)
    } catch (error) {
      console.error("Failed to fetch conversations:", error)
    }
  }, [user.id])

  const handleDeleteConversation = async (chatId: string) => {
    if (window.confirm("آیا از حذف این گفتگو مطمئن هستید؟")) {
      await deleteConversation(chatId)
      fetchConversations()
    }
  }

  useEffect(() => {
    if (!isMobile && !collapsed) {
      setSidebarCollapsed(false)
    } else if (isMobile && collapsed) {
      setIsUploadModalOpen(false)
      setIsFormModalOpen(false)
    }
  }, [isMobile, collapsed, setSidebarCollapsed])


  const handleContractUpload = async (file: File) => {
    console.log('Uploading contract:', file)
    setIsUploadModalOpen(false)

    try {
      await onContractUpload(file)
    } catch (error) {
      console.error("Failed to upload or analyze contract:", error)
      const errorMessage = error instanceof Error ? error.message : "یک خطای ناشناخته رخ داده است"
      onStartChatWithPrompt(`متاسفانه در تحلیل قرارداد "${file.name}" مشکلی پیش آمد. \n\n**خطا:** ${errorMessage}`)
    }
  }

  useEffect(() => {
    if (user.id) {
      fetchConversations()
    }
  }, [user.id, fetchConversations])


  useEffect(() => {
    if (editingChatId && editInputRef.current) {
      editInputRef.current.focus()
    }
  }, [editingChatId])

  useEffect(() => {
    if (!isMobile || collapsed) return

    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById('sidebar-container')
      if (sidebar && !sidebar.contains(event.target as Node)) {
        onToggle()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isMobile, collapsed, onToggle])

  useEffect(() => {
    if (isMobile && !collapsed) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobile, collapsed])

  const handleNewChatClick = () => {
    onStartNewConversation()
    setTimeout(() => {
      fetchConversations()
    }, 500)
  }

  const handleRename = async (conversationId: string) => {
    console.warn("handleRename is not supported in the new API");
  };


  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const handleTemplateClick = (template: LegalTemplate) => {
    setSelectedTemplate(template)
    setIsFormModalOpen(true)
  }

  const handleFormSubmit = (data: Record<string, any>) => {
    if (!selectedTemplate) return

    let prompt = `با استفاده از اطلاعات زیر، یک پیش‌نویس کامل برای ${selectedTemplate.title.replace('فرم هوشمند ', '')} تهیه کن:\n\n`

    selectedTemplate.fields.forEach(field => {
      prompt += `- ${field.label}: ${data[field.name]}\n`
    })

    prompt += `\nلطفاً متنی حقوقی و جامع با تمام مواد و تبصره‌های لازم ایجاد کن.`

    onStartChatWithPrompt(prompt)
    setIsFormModalOpen(false)
  }

  return (
    <>
      {isMobile && (
        <div
          className={cn(
            "fixed top-0 flex bg-white dark:bg-black md:dark:bg-[#202020] items-center justify-between w-full transition-transform duration-300 z-10 px-3 py-1",
            !collapsed && "-translate-x-[85%]",
          )}
        >
          <div className='size-10 flex items-center justify-center'>
            <AlignRightIcon
              className="size-6"
              onClick={() => {
                if (navigator.vibrate) navigator.vibrate(50)
                onToggle()
              }}
            />
          </div>

          <PricingButton />

          <div className='size-10 flex items-center justify-center'>
            <Button
              variant="ghost"
              className="flex aspect-square items-center justify-center size-8 p-0 group hover:bg-transparent overflow-hidden"
              onClick={onGoToMainPage}
            >
              <img
                src="/logo.png"
                alt="logo"
                className="size-full object-cover scale-100 group-hover:scale-90 group-active:scale-90 transition-all"
              />
            </Button>
          </div>
        </div>
      )}

      <SidebarBody
        isMobile={isMobile}
        collapsed={collapsed}
        onToggle={onToggle}
        onGoToMainPage={onGoToMainPage}
        recentChats={recentChats}
        editingChatId={editingChatId}
        setEditingChatId={setEditingChatId}
        editingTitle={editingTitle}
        setEditingTitle={setEditingTitle}
        editInputRef={editInputRef}
        onLoadConversation={onLoadConversation}
        handleRename={handleRename}
        handleDeleteConversation={handleDeleteConversation}
        expandedSections={expandedSections}
        handleNewChatClick={handleNewChatClick}
        toggleSection={toggleSection}
        isFormModalOpen={isFormModalOpen}
        setIsFormModalOpen={setIsFormModalOpen}
        isUploadModalOpen={isUploadModalOpen}
        setIsUploadModalOpen={setIsUploadModalOpen}
        selectedTemplate={selectedTemplate}
        onTemplateClick={handleTemplateClick}
        handleFormSubmit={handleFormSubmit}
        onStartChatWithPrompt={onStartChatWithPrompt}
        handleContractUpload={handleContractUpload}
      />
    </>
  )
}