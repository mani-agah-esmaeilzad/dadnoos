import React, { useRef, useEffect, useCallback, useState } from 'react'
import { ArrowUp, Pause, PlusIcon, X } from 'lucide-react'

import { Message } from '@/app/_ui/chat/message'
import { UploadPanel } from '@/app/_ui/chat/uploadDoc'
import { WelcomeScreen } from '@/app/_ui/chat/welcomeScreen'
import { TypingIndicator } from '@/app/_ui/chat/typingIndicator'

import { Button } from '@/app/_ui/components/button'
import { cn } from '@/app/_lib/utils'

import PricingButton from '@/app/_ui/pricing/pricing-button'

interface MessageType {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
}

interface ChatInterfaceProps {
  collapsed: boolean
  inputValue: string
  onInputChange: (value: string) => void
  onSendMessage: () => void
  onKeyPress: (e: React.KeyboardEvent) => void
  suggestions: string[]
  messages: MessageType[]
  isTyping: boolean
  useIsMobile: () => boolean
  setIsTyping: React.Dispatch<React.SetStateAction<boolean>>
  inputRef: React.RefObject<HTMLTextAreaElement | null>
  onSuggestionClick: (suggestion: string) => void
  onUpdateMessageContent: (messageId: string, newContent: string) => void
}

export default function ChatInterface({
  useIsMobile,
  inputValue,
  collapsed,
  onInputChange,
  onSendMessage,
  suggestions,
  messages,
  isTyping,
  setIsTyping,
  inputRef,
  onSuggestionClick,
  onUpdateMessageContent
}: ChatInterfaceProps) {

  const isMobile = useIsMobile()
  const [isUploadPanelOpen, setIsUploadPanelOpen] = useState(false)
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null)
  const [fontSize, setFontSize] = useState(14)

  const lastDistance = useRef<number | null>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesStartRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = () => {
    messagesStartRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // Auto-resize textarea with smooth animation
  const adjustTextareaHeight = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto'
      const scrollHeight = inputRef.current.scrollHeight
      const maxHeight = 150
      inputRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`
    }
  }, [inputRef])

  useEffect(() => {
    scrollToBottom()
  }, [messages,])

  useEffect(() => {
    adjustTextareaHeight()
  }, [inputValue, adjustTextareaHeight])

  // Handle zoom (wheel + pinch)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault()
        setFontSize(s => Math.max(10, Math.min(30, s - e.deltaY * 0.02)))
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault()

        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        )

        if (lastDistance.current) {
          if (dist > lastDistance.current + 10) setFontSize(s => Math.min(s + 1, 24))
          if (dist < lastDistance.current - 10) setFontSize(s => Math.max(s - 1, 14))
        }
        lastDistance.current = dist
      }
    }

    const resetDistance = () => lastDistance.current = null

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('touchend', resetDistance)

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', resetDistance)
    }
  }, [])

  return (
    <div className="overflow-x-hidden w-screen">
      <div className={cn(
        "flex flex-col h-full pb-7 pt-12 md:pt-0 transition-all duration-300 dark:bg-black md:dark:bg-[#202020] tracking-normal",
        !collapsed && isMobile && "-translate-x-[85%]"
      )}>

        <div className='hidden md:flex w-fit mx-auto items-center justify-center h-12'>
          <PricingButton />
        </div>

        {/* Chat Messages Area */}
        <div className="relative flex-1 overflow-y-auto scrollbar scrollbar-chat z-0 pb-16 px-2">
          <div
            className="max-w-3xl mx-auto h-fit"
          //  ref={messagesStartRef}
          >
            {messages.length === 0 &&
              <WelcomeScreen
                suggestions={suggestions}
                onSuggestionClick={onSuggestionClick}
              />
            }

            <div className="space-y-2">
              {messages.map((message, index) => (
                <div
                  key={message.id}
                  className="animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Message
                    message={message}
                    fontSize={fontSize}
                    isSelected={selectedMessageId === message.id}
                    onSelect={() => setSelectedMessageId(message.id)}
                    onCloseContext={() => setSelectedMessageId(null)}
                    onUpdateContent={(newContent) => onUpdateMessageContent(message.id, newContent)}
                    onTypingComplete={() => {
                      if (!message.isUser) setIsTyping(false)
                    }}
                  />
                </div>
              ))}

              {isTyping && <TypingIndicator />}
            </div>

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Chat Input Bar */}
        <div className="sticky bottom-0 w-full z-10 px-2" dir="rtl">
          <footer className='relative max-w-3xl mx-auto'>
            <div className='absolute bottom-0 bg-white dark:bg-background md:dark:bg-[#202020] rounded-t-[25px] size-full' />

            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!inputValue.trim() || isTyping) return
                onSendMessage()
              }}
              className="flex gap-x-1.5 items-end justify-end"
            >
              <div className="relative flex w-full items-end rounded-3xl bg-[#F2F2F2] dark:bg-[#303030] backdrop-blur-3xl transition-all">
                <div className='p-1.5 pl-0'>
                  <button
                    type="submit"
                    disabled={!inputValue.trim() || isTyping}
                    title="ارسال پیام (Enter)"
                    className="dark:bg-white bg-[#9b956d] dark:text-black aspect-square h-9 flex items-center justify-center text-white p-0.5 rounded-full cursor-pointer transition-all disabled:bg-[#9b956d]/75 dark:disabled:bg-white/75 disabled:opacity-50 disabled:text-white dark:disabled:text-black disabled:cursor-not-allowed"
                  >
                    {isTyping ? <div className="size-3.5 bg-white rounded-sm" /> : <ArrowUp className="size-5" />}
                  </button>
                </div>

                <div className='flex items-center size-full my-auto'>
                  <textarea
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => onInputChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        if (!inputValue.trim() || isTyping) return
                        onSendMessage()
                      }
                    }}
                    rows={1}
                    placeholder="سوال حقوقی خود را بپرسید"
                    className="w-full h-fit scrollbar scrollbar-input pr-3 pl-2 py-2.5 resize-none bg-transparent outline-none"
                  />
                </div>

                <Button
                  variant="ghost"
                  type="button"
                  onClick={() => onInputChange('')}
                  className={cn(
                    inputValue ? "opacity-100" : "opacity-0",
                    "hidden cursor-pointer aspect-square p-0 mt-auto m-1.5 mr-0.5 rounded-full md:flex items-center justify-center transition-opacity duration-200"
                  )}
                  title="پاک کردن متن"
                >
                  <X className='size-5' />
                </Button>
              </div>

              <div className='md:hidden w-14 aspect-square flex items-center justify-center rounded-full bg-[#F2F2F2] dark:bg-[#303030] backdrop-blur-3xl transition-all'>
                <Button
                  variant="ghost"
                  className={cn(
                    "md:hidden group cursor-pointer aspect-square p-2 h-full rounded-full flex items-center justify-center transition-opacity duration-200"
                  )}
                  title="بارگزاری"
                  onClick={() => setIsUploadPanelOpen(prev => !prev)}
                >
                  <PlusIcon className='size-5 group-active:scale-125 group-hover:scale-125 transition-transform duration-300' />
                </Button>
              </div>
            </form>
          </footer>

          <UploadPanel
            isOpen={isUploadPanelOpen}
            onClose={() => setIsUploadPanelOpen(false)}
          />
        </div>
      </div>
    </div>
  )
}