import { Fragment, RefObject, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Dialog, Transition } from "@headlessui/react"
import {
  AlignRightIcon,
  PanelRightClose,
  PanelRightOpen,
  Sparkles,
  X,
} from "lucide-react"
import { websiteName } from "@/app/_text/common"

import { Button } from "@/app/_ui/components/button"

import { LegalTemplate } from "@/app/_ui/chat/legalTemplateForm"

import { Conversation } from "@/app/_lib/services/api"
import { cn } from "@/app/_lib/utils"

import SidebarContent from "@/app/_ui/sidebar/content"
import ThemeToggle from "@/app/_ui/themeToggle"

interface SidebarProps {
  contentRef?: any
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

export default function SidebarBody({
  isMobile,
  collapsed,
  onToggle,
  onGoToMainPage,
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
  setIsFormModalOpen,
  handleNewChatClick,
  handleFormSubmit,
  isUploadModalOpen,
  setIsUploadModalOpen,
  handleContractUpload,
  onStartChatWithPrompt
}: SidebarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return

    const handleScroll = () => {
      setIsScrolled(el.scrollTop > 0)
    }

    el.addEventListener("scroll", handleScroll)
    return () => el.removeEventListener("scroll", handleScroll)
  }, [])

  if (isMobile) {
    return (
      <div className="relative z-40">

        <div
          className={cn(
            "fixed inset-0 bg-neutral-200 dark:bg-neutral-900 transition-all duration-300",
            collapsed ? "opacity-0 pointer-events-none" : "opacity-85 dark:opacity-75"
          )}
          onClick={onToggle}
        />

        <div className={cn(
          "fixed right-0 h-full w-[85%] bg-white md:dark:bg-[#191919] dark:bg-background flex flex-col transform transition-all duration-300",
          collapsed ? "translate-x-full opacity-100" : "translate-x-0 opacity-100"
        )}
        >
          <div className="flex justify-between items-center pt-2 px-2">
            <div className="flex items-center">
              <img src="/logo.png" alt="logo" className="h-10" />
              <div>
                <p className="text-sm font-bold">{websiteName}</p>
                <p className="text-[8px] -mt-0.5">دستیار حقوقی هوشمند</p>
              </div>
            </div>

            <ThemeToggle />
          </div>

          <SidebarContent
            isScrolled={isScrolled}
            isMobile={isMobile}
            collapsed={collapsed}
            onToggle={onToggle}
            toggleSection={toggleSection}
            expandedSections={expandedSections}
            recentChats={recentChats}
            onLoadConversation={onLoadConversation}
            setEditingTitle={setEditingTitle}
            handleRename={handleRename}
            handleDeleteConversation={handleDeleteConversation}
            setEditingChatId={setEditingChatId}
            editingChatId={editingChatId}
            onTemplateClick={onTemplateClick}
            editInputRef={editInputRef}
            editingTitle={editingTitle}
            selectedTemplate={selectedTemplate}
            isFormModalOpen={isFormModalOpen}
            setIsFormModalOpen={setIsFormModalOpen}
            handleNewChatClick={handleNewChatClick}
            handleFormSubmit={handleFormSubmit}
            isUploadModalOpen={isUploadModalOpen}
            setIsUploadModalOpen={setIsUploadModalOpen}
            handleContractUpload={handleContractUpload}
            onStartChatWithPrompt={onStartChatWithPrompt}
          />
          <div className='absolute bottom-0 w-full h-20 bg-gradient-to-t from-white md:dark:from-[#191919] dark:from-background to-transparent' />
        </div>
      </div>
    )
  } else {
    return (
      <aside
        className={cn(
          "transition-all duration-300 h-screen bg-white dark:bg-[#191919] border-l flex flex-col",
          !isMobile && collapsed ? "w-[60px] flex dark:bg-[#202020] border-l border-neutral-400/25" : "xl:w-1/4 lg:w-1/3 md:w-1/2 bg-white dark:bg-[#191919] dark:border-l dark:border-[#191919]",
        )}
      >
        <div className="group flex items-end justify-between px-2 h-12">
          <Button
            variant="ghost"
            className={cn(
              collapsed && "group-hover:hidden",
              "h-10 aspect-square rounded-xl p-0 group"
            )}
            onClick={onGoToMainPage}
          >
            <div className="size-full flex items-center justify-center scale-[65%] transition-all overflow-hidden">
              <img src="/logo.png" alt="logo" className="size-10 object-cover" />
            </div>
          </Button>

          <Button
            variant="ghost"
            onClick={onToggle}
            className={cn(
              collapsed && "hidden group-hover:flex items-center justify-center",
              "h-10 aspect-square rounded-xl p-0 group text-neutral-500/75 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-e-resize"
            )}
            title={collapsed ? "باز کردن منو" : "بستن منو"}
          >
            {collapsed
              ? <PanelRightOpen className="size-5" />
              : <PanelRightClose className="size-5" />
            }
          </Button>
        </div>

        <SidebarContent
          isScrolled={isScrolled}
          isMobile={isMobile}
          collapsed={collapsed}
          onToggle={onToggle}
          toggleSection={toggleSection}
          expandedSections={expandedSections}
          recentChats={recentChats}
          onLoadConversation={onLoadConversation}
          setEditingTitle={setEditingTitle}
          handleRename={handleRename}
          handleDeleteConversation={handleDeleteConversation}
          setEditingChatId={setEditingChatId}
          editingChatId={editingChatId}
          onTemplateClick={onTemplateClick}
          editInputRef={editInputRef}
          editingTitle={editingTitle}
          selectedTemplate={selectedTemplate}
          isFormModalOpen={isFormModalOpen}
          setIsFormModalOpen={setIsFormModalOpen}
          handleNewChatClick={handleNewChatClick}
          handleFormSubmit={handleFormSubmit}
          isUploadModalOpen={isUploadModalOpen}
          setIsUploadModalOpen={setIsUploadModalOpen}
          handleContractUpload={handleContractUpload}
          onStartChatWithPrompt={onStartChatWithPrompt}
        />
      </aside>
    )
  }
}