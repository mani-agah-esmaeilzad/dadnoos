import React, { useState, useRef, useEffect } from 'react'
import { Check, Copy, Expand, FileDown, Pen, Pencil, RefreshCcw, Save, ThumbsDown, ThumbsUp } from 'lucide-react'
import ReactMarkdown, { Components } from 'react-markdown'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/app/_ui/components/dialog'
import { DocumentCanvas } from '@/app/_ui/chat/documentCanvas'
import { Button } from '@/app/_ui/components/button'
import { cn } from '@/app/_lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageActions } from './messageActions'

interface MessageProps {
  message: {
    id: string
    text: string
    isUser: boolean
    timestamp: Date
  }
  isSelected: boolean
  fontSize: number
  onSelect: () => void
  onCloseContext: () => void
  onUpdateContent: (newContent: string) => void
  typingSpeed?: number
  onTypingComplete?: () => void
}

export function Message({
  message,
  isSelected,
  fontSize,
  onSelect,
  onCloseContext,
  onUpdateContent,
  typingSpeed = 6,
  onTypingComplete
}: MessageProps) {
  const [copied, setCopied] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const [documentTitle, setDocumentTitle] = useState('ویرایش سند')
  const [typingDone, setTypingDone] = useState(false)

  const holdTimer = useRef<NodeJS.Timeout | null>(null)
  const startTouch = useRef<{ x: number; y: number } | null>(null)
  const frameRef = useRef<number | null>(null)
  const indexRef = useRef(0)
  const typedRef = useRef(false)

  const convertNumbersToPersian = (text: string) => {
    const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
    return text.replace(/[0-9]/g, (d) => persianDigits[+d])
  }

  useEffect(() => {
    if (message.isUser) {
      setDisplayedText(convertNumbersToPersian(message.text))
      typedRef.current = true
      setTypingDone(true)
      if (onTypingComplete) onTypingComplete()
      return
    }

    if (typedRef.current) {
      if (!displayedText) setDisplayedText(convertNumbersToPersian(message.text))
      setTypingDone(true)
      return
    }

    setDisplayedText('')
    indexRef.current = 0
    setTypingDone(false)

    const type = () => {
      if (indexRef.current < message.text.length) {
        const nextIndex = Math.min(indexRef.current + typingSpeed, message.text.length)
        const partial = message.text.slice(0, nextIndex)
        setDisplayedText(convertNumbersToPersian(partial))
        indexRef.current = nextIndex
        frameRef.current = requestAnimationFrame(type)
      } else {
        typedRef.current = true
        setDisplayedText(convertNumbersToPersian(message.text))
        setTypingDone(true)
        if (onTypingComplete) onTypingComplete()
      }
    }

    frameRef.current = requestAnimationFrame(type)

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [message.text, message.isUser, typingSpeed, onTypingComplete])

  const copyToClipboard = async () => {
    try {
      const textToCopy = convertNumbersToPersian(message.text)
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      onCloseContext()
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const handleSave = (newContent: string) => {
    const originalText = message.text
    const updatedText = originalText.replace(
      /```doc([\s\S]*)```/,
      `\`\`\`doc\n${newContent}\n\`\`\``
    )
    onUpdateContent(updatedText)
    setIsModalOpen(false)
  }

  const renderers: Components = {
    code({ className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '')
      if (match && match[1] === 'doc') {
        const docText = String(children).trim()
        return (
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="my-4">
                <Expand className="size-4 ml-2" />
                مشاهده و ویرایش سند
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[90vw] max-w-[1200px] h-[90vh] flex flex-col p-6">
              <DialogHeader className="flex-shrink-0">
                <DialogTitle>{documentTitle}</DialogTitle>
              </DialogHeader>
              <div className="flex-grow overflow-y-auto -mx-6 px-6">
                <DocumentCanvas
                  title={documentTitle}
                  content={docText}
                  onSave={handleSave}
                />
              </div>
            </DialogContent>
          </Dialog>
        )
      }
      return (
        <div className='max-w-screen pb-10 pt-2'>
          <code
            className={cn(
              className,
              "break-words whitespace-pre-line bg-[#C8A175]/15 dark:bg-[#C8A175]/10"
            )}
            {...props}
          >
            {children}
          </code>
        </div>
      )
    },
    li: (props) => <li className="mb-1" {...props} />,
    p: (props) => <p className="leading-relaxed" {...props} />,
    hr: (props) => <hr className="my-3 border-neutral-400/25" {...props} />,
    strong: (props) => <strong className="font-semibold text-md" {...props} />,
    ul: (props) => <ul className="list-disc list-inside mb-4 pl-4" {...props} />,
    ol: (props) => <ol className="list-decimal list-inside mb-3 pl-4" {...props} />,
    h2: (props) => <h2 className="text-md font-bold mt-4 mb-2 border-b border-neutral-400/25 pb-2" {...props} />,
  }

  const isError = message.text.toLowerCase().includes("error") || message.text.includes("خطا")

  return (
    <>
      <AnimatePresence>
        {isSelected && (
          <motion.div
            initial={{ opacity: 0, transition: { duration: 0.25 } }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseContext}
            className="fixed inset-0 h-screen backdrop-blur-sm z-[998]"
          />
        )}
      </AnimatePresence>

      <div
        className={cn(
          "relative mt-3 md:mt-0 z-30",
          message.isUser
            ? 'ml-auto max-w-85/100'
            : isError ? 'mx-2 text-xs' : 'mr-3 ml-2',
          isSelected && "z-[999]"
        )}
      >
        <motion.div
          className={cn(
            'py-2 w-fit flex-shrink-0 relative z-20 overflow-x-hidden',
            message.isUser
              ? 'px-3.5 rounded-xl bg-[#9b956d]/25 dark:bg-neutral-400/25'
              : 'w-full mb-5 rounded-none',
            isError && "px-3 py-2.5 border bg-red-500/5 border-red-500/25 text-red-700/75 dark:bg-red-500/10 dark:border-red-500/50 dark:text-red-600 rounded-2xl",
            isSelected && "z-[1000]"
          )}
        >
          <div
            className="max-w-screen leading-relaxed [overflow-wrap:anywhere]"
            style={{ fontSize: `${isError ? '12px' : `${fontSize}px`}` }}
            dir="auto"
          >
            <ReactMarkdown components={renderers}>
              {displayedText}
            </ReactMarkdown>
          </div>

          <MessageActions
            isError={isError}
            typingDone={typingDone}
            isUser={message.isUser}
            copied={copied}
            onCopy={copyToClipboard}
            onEdit={() => setIsModalOpen(true)}
            onSave={() => console.log("Save clicked")}
            onThumbsUp={() => console.log("Thumbs up")}
            onThumbsDown={() => console.log("Thumbs down")}
          />
        </motion.div>

        {isError && !message.isUser &&
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.5 } }}
            transition={{ duration: 0.8 }}
            className="-mt-4 flex gap-2 text-neutral-800/50 dark:text-neutral-400/75"
          >
            <Button
              variant="ghost"
              className="aspect-square p-0 pr-2 rounded-xl flex items-center gap-2"
            >
              <RefreshCcw className="size-4" />
              <span className='text-sm ml-3 whitespace-nowrap'>بازخوانی</span>
            </Button>
          </motion.div>
        }
      </div>
    </>
  )
}