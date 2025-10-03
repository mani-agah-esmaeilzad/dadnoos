import React, { useState } from 'react'
import { FileUp, ImageUp } from 'lucide-react'
import { Button } from '@/app/_ui/components/button'
import { cn } from '@/app/_lib/utils'

import { ContractUploadModal } from '@/app/_ui/chat/contractUploadModal'
import { useChat } from '@/app/_lib/hooks/useChat'
import { motion, AnimatePresence } from 'framer-motion'

interface UploadPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function UploadPanel({ isOpen, onClose }: UploadPanelProps) {

  const {
    startChatWithPrompt,
    handleContractUpload
  } = useChat()

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)

  const contractUpload = async (file: File) => {
    console.log('Uploading contract:', file)
    setIsUploadModalOpen(false)

    try {
      // Use the new contract upload handler from the parent
      await handleContractUpload(file)
    } catch (error) {
      console.error("Failed to upload or analyze contract:", error)
      const errorMessage = error instanceof Error ? error.message : "یک خطای ناشناخته رخ داده است"
      startChatWithPrompt(`متاسفانه در تحلیل قرارداد "${file.name}" مشکلی پیش آمد. \n\n**خطا:** ${errorMessage}`)
    }
  }

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-[9997] flex items-end justify-center transition-opacity",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-100 pointer-events-none"
        )}
      >
        {/* Background Overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-black/15 dark:bg-black/55 z-[9998] transition-opacity duration-300",
            isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          )}
          onClick={onClose}
        >
          <div className='mb-auto h-1/2 bg-gradient-to-b from-white dark:from-background to-transparent' />
        </div>

        {/* Panel */}
        <div
          className={cn(
            "relative w-full max-w-3xl bg-white dark:bg-[#303030] rounded-t-2xl px-5 pt-10 pb-12 grid grid-cols-2 gap-10 transform transition-transform duration-300 z-[9999]",
            isOpen ? "translate-y-0" : "translate-y-full"
          )}
        >
          <AnimatePresence>
            {isOpen && (
              <motion.div
                key="handle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute top-1.5 left-1/2 -translate-x-1/2 h-1 w-1/6 rounded-full bg-neutral-400/25 hover:bg-neutral-400/75 active:bg-neutral-400/75 transition-colors"
                onClick={onClose}
              />
            )}
          </AnimatePresence>

          {/* Close Button */}
          {/* <Button
            variant="ghost"
            onClick={onClose}
            className="absolute top-2 right-2 size-10 p-0 flex items-center justify-center rounded-full"
          >
            <X className="size-6 text-black dark:text-white" />
          </Button> */}

          {/* Option 1: تحلیل قرارداد */}
          <Button
            variant="outline"
            className="w-full aspect-4/3 rounded-2xl justify-start px-3 h-auto"
            onClick={() => setIsUploadModalOpen(true)}
          // disabled
          >
            <div className="flex flex-col items-center mx-auto gap-3">
              <FileUp className="size-8" />
              <h3 className="text-sm">تحلیل قرارداد</h3>
            </div>
          </Button>

          {/* Option 2: تحلیل سند */}
          <Button
            variant="outline"
            className="w-full aspect-4/3 rounded-2xl justify-start px-3 h-auto disabled:opacity-25"
            onClick={() => setIsUploadModalOpen(true)}
          // disabled
          >
            <div className="flex flex-col items-center mx-auto gap-3">
              <ImageUp className="size-10" />
              <h3 className="text-sm">تحلیل سند</h3>
            </div>
          </Button>
        </div>
      </div>

      <ContractUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleContractUpload}
      />
    </>
  )
}