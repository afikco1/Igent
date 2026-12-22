import { createContext, useEffect, useRef, useState, type ReactNode } from 'react'
import * as api from '../api'
import type { ChatMessage, Conversation } from '../types'

interface ChatContextType {
  // השיחה שמוצגת עכשיו
  conversationId: string | null
  messages: ChatMessage[]
  draft: string
  isWaiting: boolean
  isLoading: boolean
  loadError: string
  setDraft: (text: string) => void
  sendMessage: (text: string) => Promise<void>
  retryMessage: (message: ChatMessage) => void
  openConversation: (id: string) => Promise<void>
  startNewChat: () => void

  // רשימת השיחות בסרגל הצד. null עד שהיא נטענת בפעם הראשונה
  conversations: Conversation[] | null
  conversationsError: string
  loadConversations: () => Promise<void>
  deleteConversation: (id: string) => Promise<void>
}

const ChatContext = createContext<ChatContextType>({} as ChatContextType)

// המזהה של השיחה נשמר בדפדפן כל עוד הלשונית פתוחה, ולכן רענון לא מתחיל שיחה חדשה
const STORAGE_KEY = 'igent-conversation'

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong.'
}

// השיחה נשמרת כאן ולא בדף הבית, כדי שלא תיעלם במעבר לדף האודות
export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversationId, setConversationId] = useState(() => sessionStorage.getItem(STORAGE_KEY))
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState('')
  const [isWaiting, setIsWaiting] = useState(false)
  const [isLoading, setIsLoading] = useState(conversationId !== null)
  const [loadError, setLoadError] = useState('')
  const [conversations, setConversations] = useState<Conversation[] | null>(null)
  const [conversationsError, setConversationsError] = useState('')

  const nextId = useRef(1)
  const currentId = useRef(conversationId)
  // עולה בכל מעבר בין שיחות. כך יודעים אם תשובה שהגיעה באיחור עדיין שייכת למסך
  const screen = useRef(0)

  useEffect(() => {
    void loadConversations()
    if (currentId.current) void openConversation(currentId.current)
  }, [])

  function changeConversation(id: string | null) {
    currentId.current = id
    setConversationId(id)

    if (id) sessionStorage.setItem(STORAGE_KEY, id)
    else sessionStorage.removeItem(STORAGE_KEY)
  }

  async function loadConversations() {
    try {
      setConversations(await api.getConversations())
      setConversationsError('')
    } catch (error) {
      setConversationsError(getErrorMessage(error))
    }
  }

  // אם המחיקה נכשלת השגיאה עוברת הלאה, וסרגל הצד מציג אותה ליד השיחה
  async function deleteConversation(id: string) {
    await api.deleteConversation(id)
    setConversations((previous) => previous?.filter((item) => item.conversation_id !== id) ?? null)

    if (id === currentId.current) startNewChat()
  }

  async function openConversation(id: string) {
    const thisScreen = ++screen.current

    if (id !== currentId.current) setMessages([])
    changeConversation(id)
    setIsWaiting(false)
    setLoadError('')
    setIsLoading(true)

    try {
      const saved = await api.getMessages(id)
      if (screen.current !== thisScreen) return

      if (saved === null) {
        startNewChat()
        return
      }

      setMessages(saved.map((item) => ({ ...item, id: nextId.current++ })))
    } catch (error) {
      if (screen.current !== thisScreen) return
      setLoadError(getErrorMessage(error))
    }

    setIsLoading(false)
  }

  function startNewChat() {
    screen.current++
    changeConversation(null)
    setMessages([])
    setDraft('')
    setIsWaiting(false)
    setIsLoading(false)
    setLoadError('')
  }

  async function sendMessage(text: string) {
    const thisScreen = screen.current
    const question: ChatMessage = { id: nextId.current++, role: 'user', content: text }

    setMessages((previous) => [...previous, question])
    setIsWaiting(true)

    try {
      const result = await api.askIgent(text, currentId.current)
      void loadConversations()

      if (screen.current !== thisScreen) {
        // המשתמש עבר לשיחה אחרת בזמן ההמתנה. אם הוא כבר חזר לשיחה הזאת, טוענים אותה שוב
        if (currentId.current === result.conversationId) void openConversation(result.conversationId)
        return
      }

      changeConversation(result.conversationId)
      setMessages((previous) => [
        ...previous,
        { id: nextId.current++, role: 'assistant', content: result.answer },
      ])
    } catch (error) {
      if (screen.current !== thisScreen) return

      const reason = getErrorMessage(error)
      setMessages((previous) =>
        previous.map((item) => (item.id === question.id ? { ...item, error: reason } : item)),
      )
    }

    setIsWaiting(false)
  }

  function retryMessage(message: ChatMessage) {
    setMessages((previous) => previous.filter((item) => item.id !== message.id))
    void sendMessage(message.content)
  }

  return (
    <ChatContext.Provider
      value={{
        conversationId,
        messages,
        draft,
        isWaiting,
        isLoading,
        loadError,
        setDraft,
        sendMessage,
        retryMessage,
        openConversation,
        startNewChat,
        conversations,
        conversationsError,
        loadConversations,
        deleteConversation,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export default ChatContext
