'use client'

import { useEffect, useState } from 'react'
import { useRouter } from "next/navigation"

import ChatInterface from '@/app/_ui/chat/chatInterface'
import Sidebar from '@/app/_ui/chat/sidebar'

import { useChat } from '@/app/_lib/hooks/useChat'
import { useChatStore } from '@/app/_lib/hooks/useChatStore'
import { useUserStore } from '@/app/_lib/hooks/store'
import { apiService } from '@/app/_lib/services/api'
import Introduction from '../_ui/introduction/section'

const DEV_USER_ID = "dev-user-01"

export default function C() {
  const { user, updateUser } = useUserStore()
  const [isAuthenticating, setIsAuthenticating] = useState(true)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true)
  const router = useRouter()

  const {
    inputValue,
    setInputValue,
    messages,
    isTyping,
    setIsTyping,
    inputRef,
    handleSendMessage,
    handleKeyPress,
    handleSuggestionClick,
    resetChatMode,
    loadConversation,
    suggestions,
    startNewConversation,
    startChatWithPrompt,
    updateMessageContent,
    handleContractUpload
  } = useChat()

  const { draftMessage, setDraftMessage } = useChatStore()

  useEffect(() => {
    const authenticateAndLoadUser = async () => {
      try {
        if (!apiService.token) {
          await apiService.getDevToken(DEV_USER_ID)
          const userInfo = await apiService.getCurrentUser()
          updateUser({ id: userInfo.id, name: userInfo.username })
        } else {
          const userInfo = await apiService.getCurrentUser()
          updateUser({ id: userInfo.id, name: userInfo.username })
        }
      } catch (error) {
        console.error("Authentication failed:", error)
      } finally {
        setIsAuthenticating(false)
      }
    }
    authenticateAndLoadUser()
  }, [isAuthenticating, updateUser])

  useEffect(() => {
    if (!draftMessage) return

    const messageToSend = draftMessage
    setDraftMessage('')
    handleSendMessage(messageToSend)
  }, [draftMessage, handleSendMessage, setDraftMessage])

  const handleGoToMainPage = () => {
    resetChatMode()
    router.push("/")
  }

  function toggleSidebarWithVibration() {
    setSidebarCollapsed(!sidebarCollapsed)

    if (navigator.vibrate) {
      navigator.vibrate(45)
    }
  }

  function useIsMobile() {
    const [isMobile, setIsMobile] = useState<boolean>(false)

    useEffect(() => {
      const checkIsMobile = () => {
        setIsMobile(window.innerWidth < 768)
      }

      checkIsMobile()
      window.addEventListener('resize', checkIsMobile)

      return () => window.removeEventListener('resize', checkIsMobile)
    }, [])

    return isMobile
  }

  const isMobile = useIsMobile()

  useEffect(() => {
    if (!isMobile) {
      setSidebarCollapsed(false)
    } else {
      setSidebarCollapsed(true)
    }
  }, [isMobile])

  // if (isAuthenticating) {
  //   return (
  //     <div className="flex items-center justify-center h-screen">
  //       <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gray-900 dark:border-white" />
  //     </div>
  //   )
  // }

  return (
    <div className="h-dvh flex">
      <Sidebar
        useIsMobile={useIsMobile}
        collapsed={sidebarCollapsed}
        onGoToMainPage={handleGoToMainPage}
        onLoadConversation={loadConversation}
        onContractUpload={handleContractUpload}
        onStartChatWithPrompt={startChatWithPrompt}
        onStartNewConversation={startNewConversation}
        onToggle={toggleSidebarWithVibration}
        setSidebarCollapsed={(collapsed) => setSidebarCollapsed(collapsed)}
      />

      <ChatInterface
        useIsMobile={useIsMobile}
        messages={messages}
        isTyping={isTyping}
        setIsTyping={setIsTyping}
        inputRef={inputRef}
        inputValue={inputValue}
        onKeyPress={handleKeyPress}
        suggestions={suggestions}
        collapsed={sidebarCollapsed}
        onInputChange={setInputValue}
        onSendMessage={handleSendMessage}
        onSuggestionClick={handleSuggestionClick}
        onUpdateMessageContent={updateMessageContent}
      />

      <Introduction
        open={!user?.id}
        onClose={() => setIsAuthenticating(false)}
      />
    </div>
  )
}