import type { ChatAnswer, Conversation, SavedMessage } from './types'

// הדפדפן מדבר רק עם השרת שלנו. הפנייה ל-Gemini והמפתח נמצאים בצד השרת.
// ב-Docker האתר והשרת נמצאים באותה כתובת, ובפיתוח השרת רץ בפורט נפרד.
const API_URL = import.meta.env.DEV ? 'http://localhost:5002/api' : '/api'

class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

async function request(path: string, options?: RequestInit) {
  let response: Response

  try {
    response = await fetch(API_URL + path, options)
  } catch {
    throw new Error('Could not reach the server. Check that it is running.')
  }

  const data = await response.json().catch(() => null)

  if (!response.ok || data === null) {
    throw new ApiError(data?.error ?? 'Something went wrong on the server.', response.status)
  }

  return data
}

export async function askIgent(message: string, conversationId: string | null): Promise<ChatAnswer> {
  const data = await request('/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, conversation_id: conversationId }),
  })

  return { conversationId: data.conversation_id, answer: data.answer }
}

export async function getConversations(): Promise<Conversation[]> {
  return request('/conversations')
}

// מחזיר null אם השיחה כבר לא קיימת במסד
export async function getMessages(conversationId: string): Promise<SavedMessage[] | null> {
  try {
    return await request(`/conversations/${encodeURIComponent(conversationId)}/messages`)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null
    throw error
  }
}

export async function deleteConversation(conversationId: string): Promise<void> {
  try {
    await request(`/conversations/${encodeURIComponent(conversationId)}`, { method: 'DELETE' })
  } catch (error) {
    // אם השיחה כבר נמחקה, למשל בלשונית אחרת, התוצאה היא מה שהמשתמש רצה
    if (error instanceof ApiError && error.status === 404) return
    throw error
  }
}
