import React from "react"
import { Button } from "@/app/_ui/components/button"
import { Check, Copy, Pencil, Save, ThumbsDown, ThumbsUp } from "lucide-react"
import { motion } from "framer-motion"

interface MessageActionsProps {
  isError: boolean
  typingDone: boolean
  isUser: boolean
  copied: boolean
  onCopy: () => void
  onEdit: () => void
  onSave?: () => void
  onThumbsUp?: () => void
  onThumbsDown?: () => void
}

export function MessageActions({
  isError,
  typingDone,
  isUser,
  copied,
  onCopy,
  onEdit,
  onSave,
  onThumbsUp,
  onThumbsDown,
}: MessageActionsProps) {
  if (isUser || isError || !typingDone) return null

  const buttons = [
    { icon: copied ? Check : Copy, onClick: onCopy },
    { icon: Pencil, onClick: onEdit },
    onSave && { icon: Save, onClick: onSave },
    onThumbsDown && { icon: ThumbsDown, onClick: onThumbsDown },
    onThumbsUp && { icon: ThumbsUp, onClick: onThumbsUp },
  ].filter(Boolean) as { icon: React.ElementType; onClick: () => void }[]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.5 } }}
      transition={{ duration: 0.8 }}
      className="mt-3 flex text-neutral-800/50 dark:text-neutral-400/75"
    >
      {buttons.map((btn, i) => (
        <Button
          key={i}
          variant="ghost"
          className="aspect-square p-0 rounded-xl flex items-center gap-2"
          onClick={btn.onClick}
        >
          <btn.icon className="size-4" />

        </Button>
      ))}
    </motion.div>
  )
}