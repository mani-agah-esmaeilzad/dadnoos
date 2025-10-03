import { useState, useRef, useCallback } from 'react'
import { useRouter, usePathname } from "next/navigation"

import { useChatStore } from '@/app/_lib/hooks/useChatStore'
import { useUserStore } from '@/app/_lib/hooks/store'
import { apiService, Message as ApiMessage, ChatRequest } from '@/app/_lib/services/api'

const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

interface ChatMessage {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
}

const parseMessageContent = (content: string): string => {
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].text) {
      return parsed.map(part => part.text).join('\n');
    }
  } catch (e) {
    return content;
  }
  return content;
}


export function useChat() {
  const router = useRouter()
  const pathname = usePathname()
  const user = useUserStore((state) => state.user)

  const [suggestions, setSuggestions] = useState<string[]>([])
  const [chatMode, setChatMode] = useState(true)
  const [inputValue, setInputValue] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const addMessage = useCallback((
    content: string,
    isUser: boolean,
  ) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString() + Math.random(),
      text: content,
      isUser,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, newMessage])
  }, [])

  const startNewConversation = () => {
    setConversationId(null)
    setMessages([])
    setInputValue('')
    setError(null)
  }

  const loadConversation = async (chatId: string) => {
    if (!user.id) return;
    try {
      setIsTyping(true);
      const history = await apiService.getMessagesByConversation(user.id, chatId);
      const formattedMessages: ChatMessage[] = history.map((msg: ApiMessage) => ({
        id: Math.random().toString(),
        text: parseMessageContent(msg.content),
        isUser: msg.role === 'user',
        timestamp: new Date(msg.timestamp),
      }));
      setMessages(formattedMessages);
      setConversationId(chatId);
    } catch (err) {
      console.error("Failed to load conversation:", err);
      setError(err instanceof Error ? err.message : 'خطا در بارگذاری گفتگو');
    } finally {
      setIsTyping(false);
    }
  };

  const deleteConversation = async (chatId: string) => {
    if (!user.id) return;
    try {
      await apiService.deleteConversation(user.id, chatId);
      if (conversationId === chatId) {
        startNewConversation();
      }
    } catch (err) {
      console.error("Failed to delete conversation:", err);
      setError(err instanceof Error ? err.message : 'خطا در حذف گفتگو');
    }
  };

  const startChatWithPrompt = (
    prompts: string | string[],
  ) => {
    startNewConversation()
    const promptArray = Array.isArray(prompts) ? prompts : [prompts]
    setSuggestions(promptArray)
  }

  const handleContractUpload = async (file: File) => {
    console.warn("handleContractUpload is not supported in the new API");
  }

  const { setDraftMessage } = useChatStore()

  const handleSendMessage = async (overrideMessage?: string) => {
    const messageText = overrideMessage ?? inputValue
    if (!messageText.trim() || !apiService.token) return

    addMessage(messageText, true)
    setInputValue('')
    setIsTyping(true)
    setError(null)

    try {
      const currentChatId = conversationId || generateUUID();
      if (!conversationId) {
        setConversationId(currentChatId);
      }

      const request: ChatRequest = {
        message: messageText,
        chat_id: currentChatId,
      }

      const response = await apiService.sendMessage(request)

      const aiMessage: ChatMessage = {
        id: Math.random().toString(),
        text: response.response,
        isUser: false,
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (err) {
      console.error('Error sending message:', err)
      setError(err instanceof Error ? err.message : 'خطا در ارتباط با سرور')
      addMessage('متأسفانه خطایی در ارتباط با سرور رخ داده است. لطفاً دوباره تلاش کنید.', false)
    } finally {
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleSuggestionClick = (query: string) => {
    setInputValue(query)
    inputRef.current?.focus()
  }

  const resetChatMode = () => {
    setChatMode(false)
    setMessages([])
    setInputValue('')
    setIsTyping(false)
    setConversationId(null)
    setError(null)
  }

  const updateMessageContent = (messageId: string, newContent: string) => {
    setMessages(prevMessages =>
      prevMessages.map(msg =>
        msg.id === messageId ? { ...msg, text: newContent } : msg
      )
    )
  }

  return {
    chatMode,
    inputValue,
    setInputValue,
    messages,
    isTyping,
    setIsTyping,
    error,
    inputRef,
    handleSendMessage,
    handleKeyPress,
    handleSuggestionClick,
    resetChatMode,
    loadConversation,
    startNewConversation,
    startChatWithPrompt,
    suggestions,
    updateMessageContent,
    handleContractUpload,
    deleteConversation,
  }
}